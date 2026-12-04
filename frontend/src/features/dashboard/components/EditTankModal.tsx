import { useEffect, useId, useState, type FormEvent, type InputHTMLAttributes } from "react";
import type { Tank } from "@/features/dashboard/context/TankContext";
import { TANK_LIMITS } from "@/features/dashboard/validateNewTank";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ImmutableStateModel } from "@/lib/frontend-oop";
import { DashboardFormField, DashboardModalShell } from "./DashboardPrimitives";

type TankPatch = Pick<Tank, "name" | "pl" | "biomass" | "targetToday" | "dispensedToday" | "fcr">;

interface EditTankModalProps {
  tank: Tank | null;
  onClose: () => void;
  onSave: (id: string, patch: TankPatch) => Promise<boolean>;
}

interface EditTankModelValues {
  name: string;
  pl: string;
  biomass: string;
  targetToday: string;
  dispensedToday: string;
  fcr: string;
}

const fieldClass =
  "min-h-11 w-full rounded-xl border border-[var(--ep-line)] bg-[var(--ep-bg)] px-3 text-sm text-[var(--ep-text)] outline-none transition focus:border-[var(--ep-primary)] focus:ring-2 focus:ring-[var(--ep-primary)]/15";

interface EditTankFormState {
  values: EditTankModelValues;
  error: string | null;
  saving: boolean;
  pendingChanges: TankPatch | null;
}

class EditTankFormModel extends ImmutableStateModel<EditTankFormState> {
  constructor(tank: Tank | null = null, state?: EditTankFormState) {
    super(
      state ?? {
        values: tank
          ? {
              name: tank.name,
              pl: tank.pl,
              biomass: String(tank.biomass),
              targetToday: String(tank.targetToday),
              dispensedToday: String(tank.dispensedToday),
              fcr: String(tank.fcr),
            }
          : {
              name: "",
              pl: "",
              biomass: "",
              targetToday: "",
              dispensedToday: "",
              fcr: "",
            },
        error: null,
        saving: false,
        pendingChanges: null,
      },
    );
  }

  protected copy(state: EditTankFormState): EditTankFormModel {
    return new EditTankFormModel(null, state);
  }

  private merge(changes: Partial<EditTankFormState>): EditTankFormModel {
    return this.copy({ ...this.state, ...changes });
  }

  getValue(key: keyof EditTankModelValues): string {
    return this.state.values[key];
  }

  getError(): string | null {
    return this.state.error;
  }

  isSaving(): boolean {
    return this.state.saving;
  }

  getPendingChanges(): TankPatch | null {
    return this.state.pendingChanges;
  }

  reset(tank: Tank): EditTankFormModel {
    return new EditTankFormModel(tank);
  }

  setField(key: keyof EditTankModelValues, value: string): EditTankFormModel {
    return this.merge({ values: { ...this.state.values, [key]: value } });
  }

  setError(error: string | null): EditTankFormModel {
    return this.merge({ error });
  }

  setSaving(saving: boolean): EditTankFormModel {
    return this.merge({ saving });
  }

  reviewChanges(): EditTankFormModel {
    return this.merge({ pendingChanges: null });
  }

  validate(): EditTankFormModel {
    const name = this.state.values.name.trim();
    const pl = this.state.values.pl.trim();
    if (!name || name.length > TANK_LIMITS.nameMaxLength || !pl || pl.length > TANK_LIMITS.plMaxLength) {
      return this.merge({
        error: `Enter a tank name and PL batch (up to ${TANK_LIMITS.nameMaxLength} characters each).`,
      });
    }

    const numericFields = [
      { label: "Biomass", raw: this.state.values.biomass, min: TANK_LIMITS.biomass.min, max: TANK_LIMITS.biomass.max, unit: " kg" },
      { label: "Feed target", raw: this.state.values.targetToday, min: TANK_LIMITS.targetToday.min, max: TANK_LIMITS.targetToday.max, unit: " kg" },
      { label: "Feed dispensed", raw: this.state.values.dispensedToday, min: TANK_LIMITS.dispensedToday.min, max: TANK_LIMITS.dispensedToday.max, unit: " kg" },
      { label: "FCR", raw: this.state.values.fcr, min: TANK_LIMITS.fcr.min, max: TANK_LIMITS.fcr.max, unit: "" },
    ];
    const parsed: number[] = [];

    for (const field of numericFields) {
      const trimmed = field.raw.trim();
      if (!/^\d+(?:\.\d{1,4})?$/.test(trimmed)) {
        return this.merge({
          error: `${field.label} must be a valid non-negative number (up to 4 decimal places).`,
        });
      }
      const value = Number(trimmed);
      if (!Number.isFinite(value) || value < field.min || value > field.max) {
        return this.merge({
          error: `${field.label} must be between ${field.min.toLocaleString("en-US")} and ${field.max.toLocaleString("en-US")}${field.unit}.`,
        });
      }
      parsed.push(value);
    }

    return this.merge({
      error: null,
      pendingChanges: {
        name,
        pl,
        biomass: parsed[0],
        targetToday: parsed[1],
        dispensedToday: parsed[2],
        fcr: parsed[3],
      },
    });
  }
}

interface TankFieldProps {
  id: string;
  fieldKey: keyof EditTankModelValues;
  label: string;
  icon: IconName;
  maxLength?: number;
}

abstract class TankFieldDefinition implements TankFieldProps {
  constructor(
    readonly id: string,
    readonly fieldKey: keyof EditTankModelValues,
    readonly label: string,
    readonly icon: IconName,
  ) {}

  abstract getValue(model: EditTankFormModel): string;
  abstract getInputProps(): InputHTMLAttributes<HTMLInputElement>;
}

class TextTankFieldDefinition extends TankFieldDefinition {
  constructor(id: string, fieldKey: keyof EditTankModelValues, label: string, icon: IconName) {
    super(id, fieldKey, label, icon);
  }

  getValue(model: EditTankFormModel): string {
    return model.getValue(this.fieldKey);
  }

  getInputProps(): InputHTMLAttributes<HTMLInputElement> {
    return {
      type: "text",
      maxLength: TANK_LIMITS.nameMaxLength,
    };
  }
}

class NumberTankFieldDefinition extends TankFieldDefinition {
  constructor(
    id: string,
    fieldKey: keyof EditTankModelValues,
    label: string,
    icon: IconName,
    private readonly max: number,
  ) {
    super(id, fieldKey, label, icon);
  }

  getValue(model: EditTankFormModel): string {
    return model.getValue(this.fieldKey);
  }

  getInputProps(): InputHTMLAttributes<HTMLInputElement> {
    return {
      type: "number",
      inputMode: "decimal",
      min: 0,
      max: this.max,
      step: "any",
    };
  }
}

const tankFields: readonly TankFieldDefinition[] = [
  new TextTankFieldDefinition("name", "name", "Tank name", "layers"),
  new TextTankFieldDefinition("pl", "pl", "PL batch code", "package"),
  new NumberTankFieldDefinition("biomass", "biomass", "Biomass stock (kg)", "sprout", TANK_LIMITS.biomass.max),
  new NumberTankFieldDefinition("target", "targetToday", "Feed target today (kg)", "utensils", TANK_LIMITS.targetToday.max),
  new NumberTankFieldDefinition("dispensed", "dispensedToday", "Feed dispensed today (kg)", "clock", TANK_LIMITS.dispensedToday.max),
  new NumberTankFieldDefinition("fcr", "fcr", "Feed conversion ratio (FCR)", "chart-bars-trend", TANK_LIMITS.fcr.max),
];

function formatDisplayId(id: string): string {
  return `#${id.replace(/^tank-?/i, "").padStart(2, "0") || id}`;
}

export function EditTankModal({ tank, onClose, onSave }: EditTankModalProps) {
  const uid = useId();
  const [model, setModel] = useState(() => new EditTankFormModel(tank));

  useEffect(() => {
    if (tank) setModel((current) => current.reset(tank));
  }, [tank]);

  useEffect(() => {
    if (!tank) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [tank]);

  useEffect(() => {
    if (!tank) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || model.isSaving()) return;
      event.preventDefault();
      if (model.getPendingChanges()) setModel((current) => current.reviewChanges());
      else onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [tank, model, onClose]);

  if (!tank) return null;
  const currentTank = tank;
  const displayId = formatDisplayId(tank.id);
  const pendingChanges = model.getPendingChanges();
  const saving = model.isSaving();
  const error = model.getError();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setModel((current) => current.validate());
  }

  async function confirmSave() {
    const pending = model.getPendingChanges();
    if (!pending || model.isSaving()) return;
    setModel((current) => current.setSaving(true).setError(null));
    const saved = await onSave(currentTank.id, pending);
    setModel((current) => current.setSaving(false));
    if (saved) {
      setModel((current) => current.reviewChanges());
      onClose();
    } else {
      setModel((current) => current.reviewChanges().setError("Could not save changes. Check your connection and try again."));
    }
  }

  return (
    <>
      {!pendingChanges && (
        <DashboardModalShell
          titleId={`${uid}-title`}
          onClose={onClose}
          backdropLabel="Close edit tank dialog"
          backdropDisabled={saving}
          panelClassName="p-6 sm:p-8"
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ep-primary)]">
                <Icon name="layers" size={12} strokeWidth={2} />
                Tank Configuration
              </p>
              <div className="mt-1 flex items-center gap-2 flex-wrap">
                <h2 id={`${uid}-title`} className="ep-font-display text-xl font-bold text-[var(--ep-text)] sm:text-2xl">
                  Edit {tank.name}
                </h2>
                <span className="inline-flex items-center rounded-md border border-[var(--ep-accent)]/30 bg-[var(--ep-accent-tint)]/60 px-2 py-0.5 font-mono text-xs font-bold text-[var(--ep-primary)] shadow-2xs">
                  {displayId}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--ep-text-muted)] sm:text-sm">
                Update stocking density, batch information, and feeding targets.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              aria-label="Close edit tank dialog"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--ep-line)] bg-[var(--ep-surface)] text-lg text-[var(--ep-text-muted)] transition-colors hover:bg-[var(--ep-tint)] hover:text-[var(--ep-primary)] disabled:opacity-50"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tankFields.map((field) => (
              <DashboardFormField key={field.id} id={`${uid}-${field.id}`} label={field.label} icon={field.icon}>
                <input
                  {...field.getInputProps()}
                  id={`${uid}-${field.id}`}
                  className={`${fieldClass} mt-1`}
                  value={field.getValue(model)}
                  onChange={(event) => setModel((current) => current.setField(field.fieldKey, event.target.value))}
                  required
                />
              </DashboardFormField>
            ))}

            {error && (
              <p role="alert" className="sm:col-span-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-600 dark:text-rose-300">
                {error}
              </p>
            )}

            <div className="mt-4 flex gap-3 sm:col-span-2">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="min-h-11 flex-1 rounded-xl border border-[var(--ep-line)] bg-[var(--ep-surface)] px-4 text-sm font-semibold text-[var(--ep-text)] transition-colors hover:bg-[var(--ep-tint)] disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-11 flex-1 rounded-xl bg-[var(--ep-primary)] px-4 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
            </div>
          </form>
        </DashboardModalShell>
      )}

      {pendingChanges && (
        <div className="dashboard-confirm-layer fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md" role="presentation">
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={`${uid}-confirm-title`}
            aria-describedby={`${uid}-confirm-description`}
            className="dashboard-confirm-panel w-full max-w-md rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-6 shadow-2xl"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ep-accent-tint)] text-[var(--ep-primary)]">
              <Icon name="check" size={18} strokeWidth={2.5} />
            </div>
            <h3 id={`${uid}-confirm-title`} className="text-lg font-bold text-[var(--ep-text)]">
              Save changes to {displayId}?
            </h3>
            <p id={`${uid}-confirm-description`} className="mt-2 text-sm leading-6 text-[var(--ep-text-muted)]">
              Are you sure you want to update the records for <strong className="text-[var(--ep-text)]">{pendingChanges.name}</strong>?
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={saving}
                onClick={() => setModel((current) => current.reviewChanges())}
                className="min-h-10 rounded-xl border border-[var(--ep-line)] px-4 text-sm font-semibold text-[var(--ep-text)] hover:bg-[var(--ep-tint)] disabled:opacity-50"
              >
                Review changes
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void confirmSave()}
                className="min-h-10 rounded-xl bg-[var(--ep-primary)] px-4 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
              >
                {saving ? "Saving…" : "Yes, save changes"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
