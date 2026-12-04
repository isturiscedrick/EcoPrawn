import type { SensorStatus } from "@/types";
import type { ApiTank } from "@/types/api";
import { getThresholds, rangeStatus } from "./thresholds";

export interface Tank {
  id: string;
  name: string;
  pl: string;
  biomass: number;
  dissolvedOxygen: number;
  ph: number;
  temperature: number;
  salinity: number;
  waterLevel: number;
  hasWaterReadings: boolean;
  hardware?: NonNullable<ApiTank["hardwareTelemetries"]>[number];
  bodyLength: number;
  weight: number;
  population: number;
  abnormal: number;
  fcr: number;
  dispensedToday: number;
  targetToday: number;
  status: SensorStatus;
}

export type NewTankInput = Omit<
  Tank,
  "id" | "status" | "hardware" | "hasWaterReadings"
>;

export function computeTankStatus(water?: {
  dissolvedOxygen: number;
  ph: number;
  temperature: number;
  salinity: number;
  waterLevel: number;
}): SensorStatus {
  if (!water) return "warn";
  const limits = getThresholds();
  const statuses = [
    rangeStatus(water.dissolvedOxygen, limits.dissolvedOxygen.min),
    rangeStatus(water.ph, limits.ph.min, limits.ph.max),
    rangeStatus(water.temperature, limits.temperature.min, limits.temperature.max),
    rangeStatus(water.salinity, limits.salinity.min, limits.salinity.max),
    rangeStatus(water.waterLevel, limits.waterLevel.min),
  ];
  return statuses.every((status) => status === "ok") ? "ok" : "warn";
}

export function mapTank(tank: ApiTank): Tank {
  const water = tank.telemetries[0];
  const scan = tank.visionScans[0];

  return {
    id: tank.id,
    name: tank.name,
    pl: tank.pl,
    biomass: tank.biomass,
    fcr: tank.fcr,
    targetToday: tank.targetToday,
    dispensedToday: tank.dispensedToday,
    dissolvedOxygen: water?.dissolvedOxygen ?? 0,
    ph: water?.ph ?? 0,
    temperature: water?.temperature ?? 0,
    salinity: water?.salinity ?? 0,
    waterLevel: water?.waterLevel ?? 0,
    hasWaterReadings: Boolean(water),
    hardware: tank.hardwareTelemetries?.[0],
    bodyLength: scan?.bodyLength ?? 0,
    weight: scan?.weight ?? 0,
    population: scan?.population ?? 0,
    abnormal: scan?.abnormalCount ?? 0,
    status: computeTankStatus(water),
  };
}

const validId = (value: string) =>
  value.length > 0 &&
  value.length <= 128 &&
  value.trim() === value &&
  !/\s/.test(value);

const validNumber = (
  value: unknown,
  min = 0,
  max = Number.MAX_VALUE,
) =>
  typeof value === "number" &&
  Number.isFinite(value) &&
  value >= min &&
  value <= max;

const validName = (value: unknown) =>
  typeof value === "string" &&
  value.trim() === value &&
  value.length > 0 &&
  value.length <= 100;

abstract class TankValueValidator {
  protected abstract validate(value: unknown): boolean;

  accepts(value: unknown): boolean {
    return this.validate(value);
  }
}

class TankTextValidator extends TankValueValidator {
  protected validate(value: unknown): boolean {
    return validName(value);
  }
}

class TankNumberValidator extends TankValueValidator {
  constructor(
    protected readonly min = 0,
    protected readonly max = Number.MAX_VALUE,
  ) {
    super();
  }

  protected validate(value: unknown): boolean {
    return validNumber(value, this.min, this.max);
  }
}

class TankIntegerValidator extends TankNumberValidator {
  constructor(min = 0, max = Number.MAX_VALUE) {
    super(min, max);
  }

  protected validate(value: unknown): boolean {
    return typeof value === "number" && Number.isInteger(value) && validNumber(value, this.min, this.max);
  }
}

const tankTextValidator = new TankTextValidator();
const tankNumberValidator = new TankNumberValidator();
const tankPopulationValidator = new TankIntegerValidator(0, 2147483647);
const tankAbnormalValidator = new TankIntegerValidator(0, 2147483647);

export function isValidNewTank(input: NewTankInput): boolean {
  return (
    tankTextValidator.accepts(input.name) &&
    tankTextValidator.accepts(input.pl) &&
    [
      input.biomass,
      input.fcr,
      input.targetToday,
      input.dispensedToday,
      input.bodyLength,
      input.weight,
    ].every((value) => tankNumberValidator.accepts(value)) &&
    tankPopulationValidator.accepts(input.population) &&
    tankAbnormalValidator.accepts(input.abnormal) &&
    input.abnormal <= input.population &&
    validNumber(input.dissolvedOxygen, 0, 100) &&
    validNumber(input.ph, 0, 14) &&
    validNumber(input.temperature, -55, 125) &&
    validNumber(input.salinity, 0, 1000) &&
    validNumber(input.waterLevel, 0, 100)
  );
}

export function isValidTankPatch(patch: Partial<Tank>): boolean {
  const entries = Object.entries(patch);
  return (
    entries.length > 0 &&
    entries.every(([key, value]) =>
      key === "name" || key === "pl"
        ? tankTextValidator.accepts(value)
        : ["biomass", "targetToday", "fcr", "dispensedToday"].includes(key) &&
          tankNumberValidator.accepts(value),
    )
  );
}

export function isValidTankId(value: string): boolean {
  return validId(value);
}
