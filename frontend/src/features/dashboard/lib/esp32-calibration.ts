export interface Calibration {
  emptyDistanceCm: number;
  fullDistanceCm: number;
}

export type CalibrationResult =
  | { ok: true; calibration: Calibration | null }
  | { ok: false; error: string };

/**
 * Both blank means "record distance only" (no calibration).
 * Otherwise both must be 2 to 400 cm, with empty greater than full.
 */
export function parseCalibration(emptyDistance: string, fullDistance: string): CalibrationResult {
  const empty = emptyDistance.trim();
  const full = fullDistance.trim();
  if (empty === "" && full === "") return { ok: true, calibration: null };

  const emptyCm = Number(empty);
  const fullCm = Number(full);
  if (
    empty === "" || full === "" ||
    !Number.isFinite(emptyCm) || !Number.isFinite(fullCm) ||
    emptyCm < 2 || fullCm > 400 ||
    fullCm < 2 || emptyCm > 400 ||
    emptyCm <= fullCm
  ) {
    return {
      ok: false,
      error: "Enter both distances from 2 to 400 cm. Empty distance must be greater than full distance.",
    };
  }
  return { ok: true, calibration: { emptyDistanceCm: emptyCm, fullDistanceCm: fullCm } };
}