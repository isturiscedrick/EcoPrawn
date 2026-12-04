import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createEsp32Parser } from "../lib/esp32-serial";
import { parseHardwareReadingResponse } from "../lib/validate-response";

export interface HardwareReading {
  id: string;
  tankId: string;
  temperature: number | null;
  distanceCm: number | null;
  waterLevel: number | null;
  recordedAt: string;
}
interface SerialSession {
  reader: ReadableStreamDefaultReader<Uint8Array> | null;
  stopped: boolean;
  abort: AbortController;
}
class Esp32SerialSession implements SerialSession {
  reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  stopped = false;
  readonly abort = new AbortController();

  stop(): void {
    this.stopped = true;
    this.abort.abort();
  }

  async cancelReader(): Promise<void> {
    await this.reader?.cancel().catch(() => {});
  }

  isStopped(): boolean {
    return this.stopped;
  }

  signal(): AbortSignal {
    return this.abort.signal;
  }
}
interface Esp32ConnectionValue {
  supported: boolean | null;
  status: "disconnected" | "connecting" | "connected";
  tankId: string | null;
  reading: HardwareReading | null;
  saved: number;
  error: string | null;
  connect: (tankId: string, emptyDistance: string, fullDistance: string) => Promise<void>;
  disconnect: () => void;
}
const Esp32Context = createContext<Esp32ConnectionValue | null>(null);

// The layout owns the reader so dashboard page changes do not close USB.
export function Esp32Provider({ children }: { children: ReactNode }) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [status, setStatus] = useState<Esp32ConnectionValue["status"]>("disconnected");
  const [tankId, setTankId] = useState<string | null>(null);
  const [reading, setReading] = useState<HardwareReading | null>(null);
  const [saved, setSaved] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const session = useRef<Esp32SerialSession | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    setSupported(Boolean(navigator.serial && window.isSecureContext));
    return () => {
      mounted.current = false;
      if (session.current) {
        session.current.stop();
        void session.current.cancelReader();
      }
    };
  }, []);

  function disconnect() {
    const current = session.current;
    if (!current) return;
    current.stop();
    void current.cancelReader();
  }

  async function connect(tankId: string, emptyDistance: string, fullDistance: string) {
    if (!navigator.serial || session.current) return;
    if (!tankId || tankId.length > 128 || tankId.trim() !== tankId || /\s/.test(tankId)) {
      setError("Choose a valid tank before connecting.");
      return;
    }
    const empty = emptyDistance.trim();
    const full = fullDistance.trim();
    const calibrated = empty !== "" || full !== "";
    if (calibrated && (empty === "" || full === "" ||
      !Number.isFinite(Number(empty)) || !Number.isFinite(Number(full)) ||
      Number(empty) < 2 || Number(full) > 400 ||
      Number(full) < 2 || Number(empty) > 400 || Number(empty) <= Number(full))) {
      setError("Enter both distances from 2 to 400 cm. Empty distance must be greater than full distance.");
      return;
    }
    const current = new Esp32SerialSession();
    session.current = current;
    setError(null);
    setSaved(0);
    setTankId(tankId);
    setReading(null);
    setStatus("connecting");
    let port: EcoPrawnSerialPort | null = null;
    try {
      // Must run directly from the button gesture so the browser can show its port chooser.
      port = await navigator.serial.requestPort();
      if (current.isStopped()) return;
      await port.open({ baudRate: 115200 });
      if (current.isStopped()) return;
      if (!port.readable) throw new Error("The serial port has no readable stream");
      current.reader = port.readable.getReader();
      if (mounted.current) setStatus("connected");
      const decoder = new TextDecoder();
      const parse = createEsp32Parser();
      let buffer = "";
      while (!current.isStopped()) {
        const { value, done } = await current.reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        if (buffer.length > 16384) { buffer = ""; continue; }
        let end: number;
        while ((end = buffer.indexOf("\n")) !== -1 && !current.isStopped()) {
          const sample = parse(buffer.slice(0, end));
          buffer = buffer.slice(end + 1);
          if (!sample) continue;
          if (sample.temperature === null && sample.distanceCm === null) {
            if (mounted.current) setError("Both sensors returned errors. Check the DS18B20 on GPIO 25 and the ultrasonic wiring.");
            continue;
          }
          try {
            const response = await fetch("/api/hardware", {
              method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ tankId, ...sample, ...(calibrated ? {
                emptyDistanceCm: Number(empty), fullDistanceCm: Number(full),
              } : {}) }),
              signal: current.signal(),
            });
            const result: unknown = await response.json();
            if (!response.ok) throw new Error(typeof result === "object" && result !== null && "error" in result && typeof result.error === "string" ? result.error : "Unable to save this reading. Check that you are signed in.");
            const savedReading = parseHardwareReadingResponse(result, tankId);
            if (mounted.current) {
              setReading(savedReading);
              window.dispatchEvent(new Event("ecoprawn:hardware-saved"));
              setSaved(count => count + 1);
              setError(sample.temperature === null ? "Temperature sensor disconnected; distance saved." :
                sample.distanceCm === null ? "Ultrasonic echo missing or outside 2 to 400 cm; temperature saved." : null);
            }
          } catch (cause) {
            if (!current.isStopped() && mounted.current) setError(cause instanceof Error ? cause.message : "Unable to save reading");
          }
        }
      }
    } catch (cause) {
      if (!current.isStopped() && mounted.current) {
        setError(cause instanceof DOMException && cause.name === "NotFoundError" ? "No port selected." :
          "Cannot open the ESP32. Close Arduino Serial Monitor, then select its USB serial port again.");
      }
    } finally {
      current.reader?.releaseLock();
      await port?.close().catch(() => {});
      if (session.current === current) session.current = null;
      if (mounted.current) setStatus("disconnected");
    }
  }

  return <Esp32Context.Provider value={{ supported, status, tankId, reading, saved, error, connect, disconnect }}>{children}</Esp32Context.Provider>;
}

export function useEsp32() {
  const connection = useContext(Esp32Context);
  if (!connection) throw new Error("useEsp32 requires Esp32Provider");
  return connection;
}
