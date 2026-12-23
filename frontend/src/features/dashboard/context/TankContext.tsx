import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { DashboardData } from "@/types/api";
import { parseDashboardResponse, parseTankMutationResponse } from "../lib/validate-response";
import {
  isValidNewTank,
  isValidTankId,
  isValidTankPatch,
  mapTank,
  type NewTankInput,
  type Tank,
} from "../lib/tank-model";
import {
  addOptimisticTankData,
  appendTank,
  buildOptimisticTank,
  confirmTankData,
  createTempTankId,
  dropTankFromTrend,
  removeTankById,
  replaceTempTank,
  restoreTankAt,
  undoOptimisticTankData,
  type CreatedScan,
} from "../lib/tank-optimistic";

export type { NewTankInput, Tank } from "../lib/tank-model";

const empty: DashboardData = {
  waterTrend: [],
  growthTrend: [],
  visionScanLog: [],
  feedSchedule: [],
  bioflocMetrics: [],
  effluentLog: [],
  alertsLog: [],
  resolvedAlerts: 0,
};

interface TankContextValue extends DashboardData {
  tanks: Tank[];
  isDbConnected: boolean;
  lastUpdatedAt: Date | null;
  loading: boolean;
  error: string | null;
  addTank: (input: NewTankInput) => Promise<boolean>;
  removeTank: (id: string) => Promise<boolean>;
  updateTank: (id: string, patch: Partial<Tank>) => Promise<boolean>;
  refreshTanks: () => Promise<void>;
  isRefreshing: boolean;
}

interface MutateOptions {
  /** Applies the optimistic change and returns a function that undoes it. */
  onOptimistic?: () => () => void;
  onSuccess?: (payload: unknown) => void;
}

const TankContext = createContext<TankContextValue | null>(null);

export function TankProvider({ children }: { children: ReactNode }) {
  const [tanks, setTanks] = useState<Tank[]>([]);
  const [data, setData] = useState(empty);
  const [isDbConnected, setConnected] = useState(false);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const refreshing = useRef(false);
  const pendingMutations = useRef(0);
  const mounted = useRef(true);
  const controller = useRef<AbortController | null>(null);

  const lastPayload = useRef("");

  const refreshTanks = useCallback(async (force = false) => {
    if (pendingMutations.current > 0 && !force) return;
    if (refreshing.current) {
      if (!force) return;
      controller.current?.abort();
    }
    refreshing.current = true;
    const request = new AbortController();
    controller.current = request;
    try {
      const res = await fetch("/api/dashboard", { cache: "no-store", signal: request.signal });
      if (res.status === 401) {
        window.location.replace("/login?error=expired");
        return;
      }
      if (!res.ok)
        throw new Error(
          "Unable to load dashboard. Check the backend connection.",
        );
      const body = await res.text();
      if (!mounted.current || request.signal.aborted || pendingMutations.current > 0) return;
      if (force || body !== lastPayload.current) {
        const result = parseDashboardResponse(JSON.parse(body));
        setTanks(result.tanks.map(mapTank));
        setData(result);
        lastPayload.current = body;
      }
      setConnected(true);
      // Refresh time-based labels at most once every 10 seconds.
      setLastUpdatedAt((previous) =>
        previous && Math.floor(previous.getTime() / 10000) === Math.floor(Date.now() / 10000)
          ? previous
          : new Date(),
      );
      setError(null);
    } catch (e) {
      if (request.signal.aborted || !mounted.current) return;
      setConnected(false);
      setError(e instanceof Error ? e.message : "Unable to load dashboard");
    } finally {
      if (controller.current === request) {
        refreshing.current = false;
        controller.current = null;
      }
      if (mounted.current && !request.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    void refreshTanks();
    const refreshVisible = () => { if (!document.hidden) void refreshTanks(); };
    const refreshNow = () => { if (!document.hidden) void refreshTanks(true); };
    const timer = setInterval(refreshVisible, 5000);
    document.addEventListener("visibilitychange", refreshVisible);
    window.addEventListener("ecoprawn:hardware-saved", refreshNow);
    window.addEventListener("ecoprawn:thresholds-updated", refreshNow);
    window.addEventListener("storage", refreshNow);
    return () => {
      mounted.current = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshVisible);
      window.removeEventListener("ecoprawn:hardware-saved", refreshNow);
      window.removeEventListener("ecoprawn:thresholds-updated", refreshNow);
      window.removeEventListener("storage", refreshNow);
      controller.current?.abort();
      controller.current = null;
      refreshing.current = false;
    };
  }, [refreshTanks]);

  const mutate = useCallback(
    async (
      url: string,
      method: string,
      body?: unknown,
      options?: MutateOptions,
    ): Promise<boolean> => {
      controller.current?.abort();
      refreshing.current = false;
      pendingMutations.current += 1;
      const rollback = mounted.current ? options?.onOptimistic?.() : undefined;
      try {
        const res = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json" },
          ...(body ? { body: JSON.stringify(body) } : {}),
        });
        if (res.status === 401) {
          rollback?.();
          window.location.replace("/login?error=expired");
          return false;
        }
        if (!res.ok)
          throw new Error("Could not save the change. Please try again.");
        const payload: unknown = await res.json().catch(() => null);
        if (mounted.current) {
          options?.onSuccess?.(payload);
          setError(null);
        }
        return true;
      } catch (e) {
        if (mounted.current) {
          rollback?.();
          setError(e instanceof Error ? e.message : "Unable to save change");
        }
        return false;
      } finally {
        pendingMutations.current = Math.max(0, pendingMutations.current - 1);
        if (mounted.current && pendingMutations.current === 0) {
          void refreshTanks(true);
        }
      }
    },
    [refreshTanks],
  );

  const refreshManually = useCallback(async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      await refreshTanks(true);
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing, refreshTanks]);

  const reject = useCallback((message: string) => {
    setError(message);
    return Promise.resolve(false);
  }, []);

  const addTank = useCallback(
    (input: NewTankInput) => {
      if (!isValidNewTank(input)) return reject("Enter valid tank measurements before saving.");
      const tempId = createTempTankId();
      const tempScanId = `scan-${tempId}`;
      const nowIso = new Date().toISOString();
      return mutate("/api/tanks", "POST", input, {
        onOptimistic: () => {
          setTanks(appendTank(buildOptimisticTank(tempId, input)));
          setData(addOptimisticTankData(tempId, tempScanId, input, nowIso));
          return () => {
            setTanks(removeTankById(tempId));
            setData(undoOptimisticTankData(tempId, tempScanId));
          };
        },
        onSuccess: (payload) => {
          const created = parseTankMutationResponse(payload);
          const mapped = mapTank(created);
          const scan = created.visionScans[0] as CreatedScan | undefined;
          setTanks(replaceTempTank(tempId, mapped));
          setData(confirmTankData(tempId, tempScanId, mapped, scan));
        },
      });
    },
    [mutate, reject],
  );

  const removeTank = useCallback(
    (id: string) => {
      if (!isValidTankId(id)) return reject("Invalid tank ID.");
      return mutate("/api/tanks/" + encodeURIComponent(id), "DELETE", undefined, {
        onOptimistic: () => {
          let removedTank: Tank | undefined;
          let removedIndex = -1;
          setTanks((prev) => {
            removedIndex = prev.findIndex((t) => t.id === id);
            removedTank = removedIndex >= 0 ? prev[removedIndex] : undefined;
            return prev.filter((t) => t.id !== id);
          });
          return () => {
            if (!removedTank) return;
            setTanks(restoreTankAt(removedTank, removedIndex));
          };
        },
        onSuccess: () => setData(dropTankFromTrend(id)),
      });
    },
    [mutate, reject],
  );

  const updateTank = useCallback(
    (id: string, patch: Partial<Tank>) => {
      if (!isValidTankId(id) || !isValidTankPatch(patch)) return reject("Invalid tank change.");
      return mutate("/api/tanks/" + encodeURIComponent(id), "PATCH", patch, {
        onOptimistic: () => {
          let previousTank: Tank | undefined;
          setTanks((prev) =>
            prev.map((t) => {
              if (t.id !== id) return t;
              previousTank = t;
              return { ...t, ...patch };
            }),
          );
          return () => {
            if (!previousTank) return;
            const restored = previousTank;
            setTanks((prev) => prev.map((t) => (t.id === id ? restored : t)));
          };
        },
      });
    },
    [mutate, reject],
  );

  const value = useMemo<TankContextValue>(
    () => ({
      ...data,
      tanks,
      isDbConnected,
      lastUpdatedAt,
      loading,
      error,
      refreshTanks: refreshManually,
      isRefreshing,
      addTank,
      removeTank,
      updateTank,
    }),
    [
      data,
      tanks,
      isDbConnected,
      lastUpdatedAt,
      loading,
      error,
      refreshManually,
      isRefreshing,
      addTank,
      removeTank,
      updateTank,
    ],
  );

  return <TankContext.Provider value={value}>{children}</TankContext.Provider>;
}

export function useTanks() {
  const value = useContext(TankContext);
  if (!value) throw new Error("useTanks requires TankProvider");
  return value;
}