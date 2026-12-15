import type { DashboardData } from "@/types/api";
import { computeTankStatus, type NewTankInput, type Tank } from "./tank-model";

/** Shape of the first vision scan returned by POST /api/tanks. */
export interface CreatedScan {
  id?: string;
  recordedAt?: string;
  notes?: string | null;
}

export function createTempTankId(): string {
  return `temp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function buildOptimisticTank(tempId: string, input: NewTankInput): Tank {
  return {
    id: tempId,
    ...input,
    hasWaterReadings: true,
    status: computeTankStatus(input),
  };
}

// ---- Tank list updaters -------------------------------------------------

export const appendTank = (tank: Tank) => (prev: Tank[]) => [...prev, tank];

export const removeTankById = (id: string) => (prev: Tank[]) =>
  prev.filter((t) => t.id !== id);

export const restoreTankAt = (restored: Tank, index: number) => (prev: Tank[]) => {
  if (prev.some((t) => t.id === restored.id)) return prev;
  const next = [...prev];
  next.splice(Math.min(Math.max(0, index), next.length), 0, restored);
  return next;
};

export const replaceTempTank = (tempId: string, mapped: Tank) => (prev: Tank[]) =>
  prev.some((t) => t.id === tempId)
    ? prev.map((t) => (t.id === tempId ? mapped : t))
    : prev.some((t) => t.id === mapped.id)
      ? prev
      : [...prev, mapped];

// ---- Dashboard data updaters --------------------------------------------

export const addOptimisticTankData =
  (tempId: string, tempScanId: string, input: NewTankInput, nowIso: string) =>
  (prev: DashboardData): DashboardData => ({
    ...prev,
    waterTrend: [...prev.waterTrend, { tankId: tempId, value: input.dissolvedOxygen }],
    growthTrend: [...prev.growthTrend, input.bodyLength],
    visionScanLog: [
      { id: tempScanId, time: nowIso, tank: input.name, note: "Scan recorded" },
      ...prev.visionScanLog,
    ],
  });

export const undoOptimisticTankData =
  (tempId: string, tempScanId: string) =>
  (prev: DashboardData): DashboardData => ({
    ...prev,
    waterTrend: prev.waterTrend.filter((r) => r.tankId !== tempId),
    growthTrend: prev.growthTrend.slice(0, -1),
    visionScanLog: prev.visionScanLog.filter((s) => s.id !== tempScanId),
  });

export const confirmTankData =
  (tempId: string, tempScanId: string, mapped: Tank, scan: CreatedScan | undefined) =>
  (prev: DashboardData): DashboardData => ({
    ...prev,
    waterTrend: prev.waterTrend.map((r) =>
      r.tankId === tempId ? { ...r, tankId: mapped.id } : r,
    ),
    visionScanLog: prev.visionScanLog.map((s) =>
      s.id === tempScanId
        ? {
            id: scan?.id ?? tempScanId,
            time: scan?.recordedAt ?? s.time,
            tank: mapped.name,
            note: scan?.notes || "Scan recorded",
          }
        : s,
    ),
  });

export const dropTankFromTrend = (id: string) => (prev: DashboardData): DashboardData => ({
  ...prev,
  waterTrend: prev.waterTrend.filter((r) => r.tankId !== id),
});