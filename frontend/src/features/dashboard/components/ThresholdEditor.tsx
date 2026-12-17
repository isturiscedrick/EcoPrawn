import { useState } from "react";
import { THRESHOLDS, type ThresholdSettings } from "@/features/dashboard/lib/thresholds";

const FIELDS = [
  { key: "dissolvedOxygen", label: "Dissolved oxygen minimum", bound: "min", unit: "mg/L" },
  { key: "ph", label: "pH minimum", bound: "min", unit: "" },
  { key: "ph", label: "pH maximum", bound: "max", unit: "" },
  { key: "temperature", label: "Temperature minimum", bound: "min", unit: "°C" },
  { key: "temperature", label: "Temperature maximum", bound: "max", unit: "°C" },
  { key: "salinity", label: "Salinity minimum", bound: "min", unit: "ppt" },
  { key: "salinity", label: "Salinity maximum", bound: "max", unit: "ppt" },
  { key: "waterLevel", label: "Water level minimum", bound: "min", unit: "%" },
] as const;

/** Inputs are edited as text so a cleared field stays empty instead of becoming 0. */
type Draft = Record<string, string>;

const fieldId = (key: string, bound: string) => `${key}.${bound}`;

function toDraft(settings: ThresholdSettings): Draft {
  const draft: Draft = {};
  for (const { key, bound } of FIELDS) {
    const group: { min: number; max?: number } = settings[key];
    draft[fieldId(key, bound)] = String(group[bound]);
  }
  return draft;
}

/** An empty field becomes NaN, which the validity check rejects. */
function fromDraft(draft: Draft): ThresholdSettings {
  const n = (key: string, bound: string) => {
    const raw = draft[fieldId(key, bound)].trim();
    return raw === "" ? NaN : Number(raw);
  };
  return {
    dissolvedOxygen: { min: n("dissolvedOxygen", "min") },
    ph: { min: n("ph", "min"), max: n("ph", "max") },
    temperature: { min: n("temperature", "min"), max: n("temperature", "max") },
    salinity: { min: n("salinity", "min"), max: n("salinity", "max") },
    waterLevel: { min: n("waterLevel", "min") },
  };
}

interface ThresholdEditorProps {
  /** The saved limits the editor starts from each time it opens. */
  settings: ThresholdSettings;
  onSave: (next: ThresholdSettings) => void;
  onRestoreDefaults: () => void;
}

export function ThresholdEditor({ settings, onSave, onRestoreDefaults }: ThresholdEditorProps) {
  const [draft, setDraft] = useState<Draft>(() => toDraft(settings));

  return (
    <div className="mb-4 rounded-xl border border-[var(--ep-line)] bg-[var(--ep-bg)] p-3">
      <p className="mb-3 text-xs font-semibold text-[var(--ep-text)]">Warning limits</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {FIELDS.map(({ key, label, bound, unit }) => {
          const id = fieldId(key, bound);
          return (
            <label key={id} className="block text-xs font-medium text-[var(--ep-text-muted)]">
              {label} {unit && <span>({unit})</span>}
              <input
                type="number"
                step="0.1"
                value={draft[id]}
                onChange={(event) => {
                  const value = event.target.value;
                  setDraft((current) => ({ ...current, [id]: value }));
                }}
                className="mt-1 min-h-10 w-full rounded-lg border border-[var(--ep-line)] bg-[var(--ep-surface)] px-3 text-sm text-[var(--ep-text)] outline-none focus:border-[var(--ep-primary)]"
              />
            </label>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => onSave(fromDraft(draft))} className="min-h-9 rounded-lg bg-[var(--ep-accent)] px-3 text-xs font-semibold text-[var(--ep-on-accent)] hover:opacity-90">Save limits</button>
        <button
          type="button"
          onClick={() => {
            setDraft(toDraft(THRESHOLDS));
            onRestoreDefaults();
          }}
          className="min-h-9 rounded-lg border border-[var(--ep-line)] px-3 text-xs font-semibold text-[var(--ep-text)] hover:bg-[var(--ep-tint)]"
        >
          Restore defaults
        </button>
      </div>
    </div>
  );
}