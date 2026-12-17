import type { Tank } from "@/features/dashboard/context/TankContext";
import type { WaterHistoryPoint } from "@/types/api";
import type { ThresholdSettings } from "./thresholds";

export type ParameterStatus = "ok" | "warn" | "unavailable";

export interface ThresholdRow {
  label: string;
  range: string;
  current: string;
  status: ParameterStatus;
}

type WaterReadingTank = Pick<
  Tank,
  "hasWaterReadings" | "dissolvedOxygen" | "ph" | "temperature" | "salinity" | "waterLevel"
>;

const between = (value: number, min: number, max: number) => value >= min && value <= max;

/** One row per monitored parameter, compared against the saved limits. */
export function buildThresholdRows(tank: WaterReadingTank, s: ThresholdSettings): ThresholdRow[] {
  const has = tank.hasWaterReadings;
  const status = (inRange: boolean): ParameterStatus =>
    !has ? "unavailable" : inRange ? "ok" : "warn";
  const show = (text: string) => (has ? text : "—");

  return [
    {
      label: "Dissolved O₂",
      range: `≥ ${s.dissolvedOxygen.min} mg/L`,
      current: show(`${tank.dissolvedOxygen.toFixed(1)} mg/L`),
      status: status(tank.dissolvedOxygen >= s.dissolvedOxygen.min),
    },
    {
      label: "pH",
      range: `${s.ph.min} – ${s.ph.max}`,
      current: show(tank.ph.toFixed(1)),
      status: status(between(tank.ph, s.ph.min, s.ph.max)),
    },
    {
      label: "Temperature",
      range: `${s.temperature.min} – ${s.temperature.max} °C`,
      current: show(`${tank.temperature.toFixed(1)} °C`),
      status: status(between(tank.temperature, s.temperature.min, s.temperature.max)),
    },
    {
      label: "Salinity",
      range: `${s.salinity.min} – ${s.salinity.max} ppt`,
      current: show(`${tank.salinity} ppt`),
      status: status(between(tank.salinity, s.salinity.min, s.salinity.max)),
    },
    {
      label: "Water Level",
      range: `≥ ${s.waterLevel.min}%`,
      current: show(`${tank.waterLevel}%`),
      status: status(tank.waterLevel >= s.waterLevel.min),
    },
  ];
}

/** Same rules the Save button used inline. */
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

export const WATER_CSV_HEADERS = [
  "Tank",
  "Record type",
  "Recorded at",
  "Dissolved oxygen (mg/L)",
  "pH",
  "Temperature (°C)",
  "Salinity (ppt)",
  "Water level (%)",
];

export function waterCsvRows(
  tanks: Pick<Tank, "id" | "name" | "dissolvedOxygen" | "ph" | "temperature" | "salinity" | "waterLevel">[],
  history: WaterHistoryPoint[],
): (string | number)[][] {
  return [
    ...tanks.map((tank) => [
      tank.name, "Current", "", tank.dissolvedOxygen, tank.ph, tank.temperature, tank.salinity, tank.waterLevel,
    ]),
    ...history.map((point) => [
      tanks.find((tank) => tank.id === point.tankId)?.name ?? point.tankId,
      "Historical",
      point.recordedAt,
      point.dissolvedOxygen,
      point.ph,
      point.temperature,
      point.salinity,
      point.waterLevel,
    ]),
  ];
}