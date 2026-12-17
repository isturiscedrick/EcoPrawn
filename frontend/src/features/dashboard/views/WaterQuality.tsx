import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { Panel } from "@/features/dashboard/components/DashboardPrimitives";
import { WaterHistoryChart } from "@/features/dashboard/components/AnalyticsCharts";
import { ThresholdEditor } from "@/features/dashboard/components/ThresholdEditor";
import { useTanks } from "@/features/dashboard/context/TankContext";
import { downloadCsv } from "@/utils/downloadCsv";
import { DashboardInlineEmptyState, DashboardViewSkeleton } from "@/features/dashboard/components/DashboardStates";
import { saveThresholds, type ThresholdSettings } from "@/features/dashboard/lib/thresholds";
import {
  buildThresholdRows,
  isValidThresholds,
  WATER_CSV_HEADERS,
  waterCsvRows,
  type ParameterStatus,
} from "@/features/dashboard/lib/threshold-rows";
import { useThresholdSettings } from "@/features/dashboard/hooks/useThresholdSettings";
import { DashboardPageHeader } from "@/features/dashboard/components/DashboardPageHeader";

const STATUS_STYLE: Record<ParameterStatus, { text: string; label: string }> = {
  ok: { text: "text-emerald-600", label: "In range" },
  warn: { text: "text-amber-600", label: "Watch" },
  unavailable: { text: "text-[var(--ep-text-muted)]", label: "No reading" },
};

export function WaterQuality() {
  const { tanks, waterHistory = [], loading } = useTanks();
  const [selectedTankId, setSelectedTankId] = useState<string | null>(null);
  // Saved limits only. The editor keeps its own draft until Save.
  const [thresholdSettings] = useThresholdSettings();
  const [editingThresholds, setEditingThresholds] = useState(false);
  const [thresholdMessage, setThresholdMessage] = useState("");

  useEffect(() => {
    if (!tanks.length) return;
    const storageKey = "ecoprawn.dashboard.selected-tank";
    const requestedTankId = window.sessionStorage.getItem(storageKey);
    if (!requestedTankId) return;
    window.sessionStorage.removeItem(storageKey);
    if (tanks.some((tank) => tank.id === requestedTankId)) {
      setSelectedTankId(requestedTankId);
    }
  }, [tanks]);

  const tankCount = tanks.length;
  const selectedTank = tanks.find((tank) => tank.id === selectedTankId) ?? tanks[0];
  const selectedTankIndex = tanks.findIndex((tank) => tank.id === selectedTank?.id);

  const rows = useMemo(
    () => (selectedTank ? buildThresholdRows(selectedTank, thresholdSettings) : []),
    [selectedTank, thresholdSettings],
  );

  if (loading) return <DashboardViewSkeleton variant="water" />;

  // Tanks with no readings have no range status, so they are not "out of range".
  const warnCount = tanks.filter((t) => t.hasWaterReadings && t.status === "warn").length;
  const hasAnyReadings = tanks.some((t) => t.hasWaterReadings);
  const rowCount = (status: ParameterStatus) => rows.filter((row) => row.status === status).length;

  // "Nominal" is only true when there is data that says so.
  const pill =
    tankCount === 0
      ? { label: "No tanks yet", dot: "bg-slate-400" }
      : !hasAnyReadings
        ? { label: "Waiting for sensor data", dot: "bg-slate-400" }
        : warnCount === 0
          ? { label: "All parameters nominal", dot: "ep-pulse-dot bg-[var(--ep-accent)]" }
          : {
              label: `${warnCount} tank${warnCount !== 1 ? "s" : ""} out of range`,
              dot: "bg-[var(--amber)]",
            };

  function handleTankTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tankCount;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + tankCount) % tankCount;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tankCount - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelectedTankId(tanks[nextIndex].id);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='tab']")[nextIndex]?.focus();
  }

  function handleSaveLimits(next: ThresholdSettings) {
    if (!isValidThresholds(next)) {
      setThresholdMessage("Fill in every limit and make sure each minimum is below its maximum.");
      return;
    }
    saveThresholds(next);
    setThresholdMessage("Limits saved on this device.");
    setEditingThresholds(false);
  }

  return (
    <div className="dashboard-water-quality-page">
      <DashboardPageHeader
        eyebrow="Operations"
        title="Water Quality"
        description="Live readings, safe ranges, and sensor history."
      />
      <div className="mb-4 flex flex-wrap items-center justify-end gap-3">
        <button type="button" onClick={() => {
          downloadCsv(`ecoprawn-water-quality-${new Date().toISOString().slice(0, 10)}.csv`, WATER_CSV_HEADERS, waterCsvRows(tanks, waterHistory));
        }} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--ep-line)] bg-[var(--ep-surface)] px-3 text-xs font-semibold text-[var(--ep-primary)] transition-colors hover:bg-[var(--ep-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ep-primary)] sm:w-auto">
          <span aria-hidden="true">↓</span> Export readings
        </button>
        <div className="inline-flex items-center gap-2 bg-[var(--ep-surface)] border border-[var(--ep-line)] px-4 py-[9px] rounded-full text-[12.5px] font-semibold text-[var(--water-deep)] shadow-[var(--shadow-pill)]">
          <span className={`w-[7px] h-[7px] rounded-full ${pill.dot}`} />
          {pill.label}
        </div>
      </div>
      {tankCount > 0 ? (
        <>
          <div className="mb-4">
            <div className="ep-font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--ep-accent)] mb-2">
              Tank details
            </div>
            <div role="tablist" aria-label="Water quality by tank" className="flex gap-2 overflow-x-auto pb-1">
              {tanks.map((tank, index) => (
                <button
                  key={tank.id}
                  id={`water-tank-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selectedTankIndex === index}
                  aria-controls="water-tank-details"
                  tabIndex={selectedTankIndex === index ? 0 : -1}
                  onClick={() => { setSelectedTankId(tank.id); window.sessionStorage.setItem("ecoprawn.dashboard.selected-tank", tank.id); }}
                  onKeyDown={(event) => handleTankTabKeyDown(event, index)}
                  className={`min-h-11 shrink-0 touch-manipulation rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ep-accent)] ${
                    selectedTankIndex === index
                      ? "border-[var(--ep-accent)] bg-[var(--ep-accent)] text-[var(--ep-on-accent)]"
                      : "border-[var(--ep-line)] bg-[var(--ep-surface)] text-[var(--water-deep)] hover:border-[var(--ep-accent)]"
                  }`}
                >
                  <span className={`mr-2 inline-block h-2 w-2 rounded-full align-middle ${!tank.hasWaterReadings ? "bg-slate-400" : tank.status === "ok" ? "bg-emerald-500" : "bg-amber-500"}`} aria-hidden="true" />
                  <span className="mr-1.5 ep-font-mono text-[11px] font-bold opacity-80">#{String(index + 1).padStart(2, "0")}</span>
                  {tank.name}
                </button>
              ))}
            </div>
          </div>

          <div
            id="water-tank-details"
            role="tabpanel"
            aria-labelledby={`water-tank-tab-${selectedTankIndex}`}
            className="mb-4"
          >
            <Panel title={`Water quality limits — #${String(selectedTankIndex + 1).padStart(2, "0")} ${selectedTank.name}`} badge="Sensor limits">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <button type="button" onClick={() => { setEditingThresholds(value => !value); setThresholdMessage(""); }} className="min-h-9 rounded-lg border border-[var(--ep-line)] px-3 text-xs font-semibold text-[var(--ep-primary)] hover:bg-[var(--ep-tint)]">{editingThresholds ? "Close settings" : "Customize limits"}</button>
                  {thresholdMessage && <span role="status" className="text-xs text-[var(--ep-text-muted)]">{thresholdMessage}</span>}
              </div>
              {editingThresholds && (
                <ThresholdEditor
                  settings={thresholdSettings}
                  onSave={handleSaveLimits}
                  onRestoreDefaults={() => setThresholdMessage("Default limits restored. Save to apply them.")}
                />
              )}
              {!selectedTank.hasWaterReadings && <p role="status" className="mb-3 rounded-xl border border-slate-400/30 bg-slate-400/10 px-3 py-2 text-xs text-[var(--ep-text-muted)]">Waiting for sensor data; range status is unavailable.</p>}
              <div className="mb-3 grid grid-cols-3 gap-2" aria-label="Parameter status summary">
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3"><div className="text-[10px] text-[var(--ep-text-muted)]">In range</div><div className="mt-1 text-lg font-semibold tabular-nums text-emerald-600">{rowCount("ok")}</div></div>
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3"><div className="text-[10px] text-[var(--ep-text-muted)]">Watch</div><div className="mt-1 text-lg font-semibold tabular-nums text-amber-600">{rowCount("warn")}</div></div>
                <div className="rounded-xl border border-[var(--ep-line)] bg-[var(--ep-bg)] p-3"><div className="text-[10px] text-[var(--ep-text-muted)]">No reading</div><div className="mt-1 text-lg font-semibold tabular-nums text-[var(--ep-text-muted)]">{rowCount("unavailable")}</div></div>
              </div>
              <div className="flex flex-col gap-2.5">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="dashboard-hover flex items-center justify-between rounded-[10px] border border-[var(--ep-line)] p-3"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-[var(--water-deep)]">{row.label}</div>
                      <div className="ep-font-mono text-[11px] text-[var(--ep-text-muted)]">{row.range}</div>
                    </div>
                    <div className="text-right">
                      <div className="ep-font-mono text-[12.5px] font-semibold text-[var(--water-deep)]">
                        {row.current}
                      </div>
                      <div className={`text-[10px] font-semibold ${STATUS_STYLE[row.status].text}`}>
                        {STATUS_STYLE[row.status].label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <div className="mb-4">
            <Panel title="Water quality over time" badge={`${waterHistory.length} readings`}>
              <WaterHistoryChart data={waterHistory} tanks={tanks.map(tank => ({ id: tank.id, name: tank.name }))} />
            </Panel>
          </div>

        </>
      ) : (
        <Panel title="Water Quality" badge="0 tanks">
          <DashboardInlineEmptyState message="No tanks yet. Add one on the Tanks page." />
        </Panel>
      )}
    </div>
  );
}