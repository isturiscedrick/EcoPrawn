import type { ApiTank, DashboardData } from "@/types/api";
import type { HardwareReading } from "../context/Esp32Context";

type RecordValue = Record<string, unknown>;
type Check = (value: unknown) => boolean;

// ---- Primitive checks ----------------------------------------------------

const record = (value: unknown): value is RecordValue =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const text: Check = (value) => typeof value === "string";
const inRange =
  (min: number, max = Number.MAX_VALUE): Check =>
  (value) =>
    typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
const count: Check = (value) => Number.isInteger(value) && inRange(0, 2147483647)(value);
const date: Check = (value) =>
  typeof value === "string" && value.length > 0 && Number.isFinite(Date.parse(value));
const tankId: Check = (value) =>
  typeof value === "string" &&
  value.length > 0 &&
  value.length <= 128 &&
  value.trim() === value &&
  !/\s/.test(value);

// ---- Combinators ---------------------------------------------------------

/** Passes when the value is an object and every listed field passes its check. */
const shape =
  (fields: Record<string, Check>): Check =>
  (value) =>
    record(value) && Object.entries(fields).every(([key, check]) => check(value[key]));
const arrayOf =
  (check: Check): Check =>
  (value) =>
    Array.isArray(value) && value.every(check);
const nullable =
  (check: Check): Check =>
  (value) =>
    value === null || check(value);
const optional =
  (check: Check): Check =>
  (value) =>
    value === undefined || check(value);
const oneOf =
  (...allowed: unknown[]): Check =>
  (value) =>
    allowed.includes(value);

// ---- Shared schemas (each declared once) ---------------------------------

const waterFields = {
  dissolvedOxygen: inRange(0, 100),
  ph: inRange(0, 14),
  temperature: inRange(-55, 125),
  salinity: inRange(0, 1000),
  waterLevel: inRange(0, 100),
};

const scanFields = {
  bodyLength: inRange(0),
  weight: inRange(0),
  population: count,
  abnormalCount: count,
};

const hardwareShape = shape({
  id: tankId,
  tankId,
  temperature: nullable(inRange(-55, 125)),
  distanceCm: nullable(inRange(2, 400)),
  waterLevel: nullable(inRange(0, 100)),
  recordedAt: date,
});

export function isHardwareReading(value: unknown, expectedTankId?: string): value is HardwareReading {
  return (
    record(value) &&
    hardwareShape(value) &&
    (expectedTankId === undefined || value.tankId === expectedTankId) &&
    // A calibrated level needs the raw distance it was derived from.
    (value.waterLevel === null || value.distanceCm !== null)
  );
}

export function parseHardwareReadingResponse(value: unknown, expectedTankId: string): HardwareReading {
  if (!record(value) || value.success !== true || !isHardwareReading(value.reading, expectedTankId)) {
    throw new Error("Invalid hardware reading response");
  }
  return value.reading;
}

export function parseHardwareListResponse(value: unknown, expectedTankId: string): HardwareReading[] {
  if (
    !record(value) ||
    value.success !== true ||
    !arrayOf((item) => isHardwareReading(item, expectedTankId))(value.readings)
  ) {
    throw new Error("Invalid hardware readings response");
  }
  return value.readings as HardwareReading[];
}

const tankShape = shape({
  id: tankId,
  name: text,
  pl: text,
  biomass: inRange(0),
  fcr: inRange(0),
  targetToday: inRange(0),
  dispensedToday: inRange(0),
  telemetries: arrayOf(shape(waterFields)),
  visionScans: arrayOf(shape(scanFields)),
});

export function isTank(value: unknown): value is ApiTank {
  return (
    record(value) &&
    tankShape(value) &&
    // tankShape already confirmed value.id is a valid string.
    optional(arrayOf((item) => isHardwareReading(item, value.id as string)))(value.hardwareTelemetries)
  );
}

export function parseTankMutationResponse(value: unknown): ApiTank {
  if (!record(value) || value.success !== true || !isTank(value.tank)) {
    throw new Error("Invalid tank response");
  }
  return value.tank;
}

const dashboardShape = shape({
  tanks: arrayOf(isTank),
  waterTrend: arrayOf(shape({ tankId, value: inRange(0, 100) })),
  growthTrend: arrayOf(inRange(0)),
  waterHistory: optional(arrayOf(shape({ tankId, recordedAt: date, ...waterFields }))),
  growthHistory: optional(
    arrayOf(shape({ tankId, tankName: text, recordedAt: date, ...scanFields })),
  ),
  visionScanLog: arrayOf(shape({ id: text, time: date, tank: text, note: text })),
  feedSchedule: arrayOf(
    shape({ id: text, time: text, amount: text, status: oneOf("done", "upcoming") }),
  ),
  bioflocMetrics: arrayOf(
    shape({ label: text, value: text, unit: text, status: oneOf("ok", "warn") }),
  ),
  effluentLog: arrayOf(shape({ id: text, time: date, event: text, detail: text })),
  alertsLog: arrayOf(
    shape({ icon: oneOf("warn", "info"), title: text, detail: text, time: date }),
  ),
  resolvedAlerts: count,
});

export function parseDashboardResponse(value: unknown): DashboardData & { tanks: ApiTank[] } {
  if (!record(value) || value.success !== true || !dashboardShape(value)) {
    throw new Error("Invalid dashboard response");
  }
  return value as unknown as DashboardData & { tanks: ApiTank[] };
}