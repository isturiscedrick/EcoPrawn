import type { SensorStatus } from "@/types";

export type ThresholdSettings = {
  dissolvedOxygen: { min: number };
  ph: { min: number; max: number };
  temperature: { min: number; max: number };
  salinity: { min: number; max: number };
  waterLevel: { min: number };
};

export const THRESHOLDS: ThresholdSettings = {
  dissolvedOxygen: { min: 4.5 },
  ph: { min: 7.5, max: 8.5 },
  temperature: { min: 26, max: 30 },
  salinity: { min: 10, max: 20 },
  waterLevel: { min: 90 },
};

const STORAGE_KEY = "ecoprawn.water-quality-thresholds";

/** The one definition of a usable set of limits. Used when saving and when loading. */
export function isValidThresholds(s: ThresholdSettings): boolean {
  const values = [
    s.dissolvedOxygen.min,
    s.ph.min, s.ph.max,
    s.temperature.min, s.temperature.max,
    s.salinity.min, s.salinity.max,
    s.waterLevel.min,
  ];
  return (
    values.every(Number.isFinite) &&
    s.dissolvedOxygen.min >= 0 && s.dissolvedOxygen.min <= 20 &&
    s.ph.min >= 0 && s.ph.max <= 14 && s.ph.min < s.ph.max &&
    s.temperature.min >= -5 && s.temperature.max <= 60 && s.temperature.min < s.temperature.max &&
    s.salinity.min >= 0 && s.salinity.max <= 100 && s.salinity.min < s.salinity.max &&
    s.waterLevel.min >= 0 && s.waterLevel.min <= 100
  );
}

export function getThresholds(): ThresholdSettings {
  if (typeof window === "undefined") return THRESHOLDS;
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return THRESHOLDS;
    const value = parsed as Record<string, Record<string, unknown>>;
    const next: ThresholdSettings = {
      dissolvedOxygen: { min: Number(value.dissolvedOxygen?.min) },
      ph: { min: Number(value.ph?.min), max: Number(value.ph?.max) },
      temperature: { min: Number(value.temperature?.min), max: Number(value.temperature?.max) },
      salinity: { min: Number(value.salinity?.min), max: Number(value.salinity?.max) },
      waterLevel: { min: Number(value.waterLevel?.min) },
    };
    return isValidThresholds(next) ? next : THRESHOLDS;
  } catch {
    return THRESHOLDS;
  }
}

export function saveThresholds(value: ThresholdSettings): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("ecoprawn:thresholds-updated"));
}

export function rangeStatus(value: number, min?: number, max?: number): SensorStatus {
  if (min !== undefined && value < min) return "warn";
  if (max !== undefined && value > max) return "warn";
  return "ok";
}

export const GAUGE_SCALE = {
  dissolvedOxygen: { min: 0, max: 8 },
  ph: { min: 6, max: 10 },
  temperature: { min: 20, max: 36 },
  salinity: { min: 0, max: 30 },
  waterLevel: { min: 0, max: 100 },
} as const;

export function scalePct(value: number, scale: { min: number; max: number }): number {
  const pct = ((value - scale.min) / (scale.max - scale.min)) * 100;
  return Math.max(0, Math.min(100, pct));
}