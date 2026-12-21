import type { Tank } from "@/features/dashboard/lib/tank-model";
import { TANK_LIMITS } from "@/features/dashboard/validateNewTank";

export type TankPatch = Pick<
  Tank,
  "name" | "pl" | "biomass" | "targetToday" | "dispensedToday" | "fcr"
>;

/** The form holds every field as text until it is validated. */
export type EditTankValues = Record<keyof TankPatch, string>;

type NumericKey = "biomass" | "targetToday" | "dispensedToday" | "fcr";

const NUMERIC_RULES: readonly {
  key: NumericKey;
  label: string;
  limit: { min: number; max: number };
  unit: string;
}[] = [
  { key: "biomass", label: "Biomass", limit: TANK_LIMITS.biomass, unit: " kg" },
  { key: "targetToday", label: "Feed target", limit: TANK_LIMITS.targetToday, unit: " kg" },
  { key: "dispensedToday", label: "Feed dispensed", limit: TANK_LIMITS.dispensedToday, unit: " kg" },
  { key: "fcr", label: "FCR", limit: TANK_LIMITS.fcr, unit: "" },
];

const NUMBER_PATTERN = /^\d+(?:\.\d{1,4})?$/;

export type EditTankResult =
  | { patch: TankPatch; error?: never }
  | { error: string; patch?: never };

export function validateTankEdit(values: EditTankValues): EditTankResult {
  const name = values.name.trim();
  const pl = values.pl.trim();
  if (
    !name ||
    name.length > TANK_LIMITS.nameMaxLength ||
    !pl ||
    pl.length > TANK_LIMITS.plMaxLength
  ) {
    return {
      error: `Enter a tank name and PL batch (up to ${TANK_LIMITS.nameMaxLength} characters each).`,
    };
  }

  const numbers = {} as Record<NumericKey, number>;
  for (const { key, label, limit, unit } of NUMERIC_RULES) {
    const raw = values[key].trim();
    if (!NUMBER_PATTERN.test(raw)) {
      return { error: `${label} must be a valid non-negative number (up to 4 decimal places).` };
    }
    const value = Number(raw);
    if (!Number.isFinite(value) || value < limit.min || value > limit.max) {
      return {
        error: `${label} must be between ${limit.min.toLocaleString("en-US")} and ${limit.max.toLocaleString("en-US")}${unit}.`,
      };
    }
    numbers[key] = value;
  }

  return { patch: { name, pl, ...numbers } };
}