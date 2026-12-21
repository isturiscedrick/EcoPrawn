import { useEffect, useId, useState, type FormEvent, type InputHTMLAttributes } from "react";
import type { Tank } from "@/features/dashboard/context/TankContext";
import { TANK_LIMITS } from "@/features/dashboard/validateNewTank";
import {
  validateTankEdit,
  type EditTankValues,
  type TankPatch,
} from "@/features/dashboard/validateEditTank";
import { Icon, type IconName } from "@/components/ui/Icon";
import { DashboardFormField, DashboardModalShell } from "./DashboardPrimitives";

interface EditTankModalProps {
  tank: Tank | null;
  onClose: () => void;
  onSave: (id: string, patch: TankPatch) => Promise<boolean>;
}

const fieldClass =
  "min-h-11 w-full rounded-xl border border-[var(--ep-line)] bg-[var(--ep-bg)] px-3 text-sm text-[var(--ep-text)] outline-none transition focus:border-[var(--ep-primary)] focus:ring-2 focus:ring-[var(--ep-primary)]/15";

type FieldDef =
  | { kind: "text"; id: string; key: keyof EditTankValues; label: string; icon: IconName; maxLength: number }
  | { kind: "number"; id: string; key: keyof EditTankValues; label: string; icon: IconName; max: number };

const FIELDS: readonly FieldDef[] = [
  { kind: "text", id: "name", key: "name", label: "Tank name", icon: "layers", maxLength: TANK_LIMITS.nameMaxLength },
  { kind: "text", id: "pl", key: "pl", label: "PL batch code", icon: "package", maxLength: TANK_LIMITS.plMaxLength },
  { kind: "number", id: "biomass", key: "biomass", label: "Biomass stock (kg)", icon: "sprout", max: TANK_LIMITS.biomass.max },
  { kind: "number", id: "target", key: "targetToday", label: "Feed target today (kg)", icon: "utensils", max: TANK_LIMITS.targetToday.max },
  { kind: "number", id: "dispensed", key: "dispensedToday", label: "Feed dispensed today (kg)", icon: "clock", max: TANK_LIMITS.dispensedToday.max },
  { kind: "number", id: "fcr", key: "fcr", label: "Feed conversion ratio (FCR)", icon: "chart-bars-trend", max: TANK_LIMITS.fcr.max },
];

function inputPropsFor(field: FieldDef): InputHTMLAttributes<HTMLInputElement> {
  return field.kind === "text"
    ? { type: "text", maxLength: field.maxLength }
    : { type: "number", inputMode: "decimal", min: 0, max: field.max, step: "any" };
}

const BLANK_VALUES: EditTankValues = {
  name: "",
  pl: "",
  biomass: "",
  targetToday: "",
  dispensedToday: "",
  fcr: "",
};

function toFormValues(tank: Tank | null): EditTankValues {
  if (!tank) return BLANK_VALUES;
  return {
    name: tank.name,
    pl: tank.pl,
    biomass: String(tank.biomass),
    targetToday: String(tank.targetToday),
    dispensedToday: String(tank.dispensedToday),
    fcr: String(tank.fcr),
  };
}

function formatDisplayId(id: string): string {
  return `#${id.replace(/^tank-?/i, "").padStart(2, "0") || id}`;
}

interface SaveConfirmDialogProps {
  uid: string;
  displayId: string;
  tankName: string;
  saving: boolean;
  onReview: () => void;
  onConfirm: () => void;
}

function SaveConfirmDialog({ uid, displayId, tankName, saving, onReview, onConfirm }: SaveConfirmDialogProps) {
  return (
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
          Are you sure you want to update the records for <strong className="text-[var(--ep-text)]">{tankName}</strong>?
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={saving}
            onClick={onReview}
            className="min-h-10 rounded-xl border border-[var(--ep-line)] px-4 text-sm font-semibold text-[var(--ep-text)] hover:bg-[var(--ep-tint)] disabled:opacity-50"
          >
            Review changes
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onConfirm}
            className="min-h-10 rounded-xl bg-[var(--ep-primary)] px-4 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Saving…" : "Yes, save changes"}
          </button>
        </div>
      </section>
    </div>
  );
}

export function EditTankModal({ tank, onClose, onSave }: EditTankModalProps) {
  const uid = useId();
  const [values, setValues] = useState<EditTankValues>(() => toFormValues(tank));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // Set once the form validates; shows the confirm step until saved or reviewed.
  const [pending, setPending] = useState<TankPatch | null>(null);

  useEffect(() => {
    if (!tank) return;
    setValues(toFormValues(tank));
    setError(null);
    setSaving(false);
    setPending(null);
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
      if (event.key !== "Escape" || saving) return;
      event.preventDefault();
      if (pending) setPending(null);
      else onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [tank, saving, pending, onClose]);

  if (!tank) return null;
  const currentTank = tank;
  const displayId = formatDisplayId(tank.id);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const result = validateTankEdit(values);
    if (!result.patch) {
      setError(result.error);
      return;
    }
    setError(null);
    setPending(result.patch);
  }

  async function confirmSave() {
    if (!pending || saving) return;
    setSaving(true);
    setError(null);
    const saved = await onSave(currentTank.id, pending);
    setSaving(false);
    setPending(null);
    if (saved) onClose();
    else setError("Could not save changes. Check your connection and try again.");
  }

  return (
    <>
      {!pending && (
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
            {FIELDS.map((field) => (
              <DashboardFormField key={field.id} id={`${uid}-${field.id}`} label={field.label} icon={field.icon}>
                <input
                  {...inputPropsFor(field)}
                  id={`${uid}-${field.id}`}
                  className={`${fieldClass} mt-1`}
                  value={values[field.key]}
                  onChange={(event) => {
                    const value = event.target.value;
                    setValues((current) => ({ ...current, [field.key]: value }));
                  }}
                  required
                />
              </DashboardFormField>
            ))}

            {error && (
              <p role="alert" className="sm:col-span-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-600 ">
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

      {pending && (
        <SaveConfirmDialog
          uid={uid}
          displayId={displayId}
          tankName={pending.name}
          saving={saving}
          onReview={() => setPending(null)}
          onConfirm={() => void confirmSave()}
        />
      )}
    </>
  );
}