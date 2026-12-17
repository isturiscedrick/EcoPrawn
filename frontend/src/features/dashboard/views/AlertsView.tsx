import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Icon } from "@/components/ui/Icon";
import { AlertRow } from "@/features/dashboard/components/DashboardRows";
import { KpiGrid, Panel, KpiCard } from "@/features/dashboard/components/DashboardPrimitives";
import { DashboardPageHeader } from "@/features/dashboard/components/DashboardPageHeader";
import { DonutChart } from "@/features/dashboard/components/AnalyticsCharts";
import { useTanks } from "@/features/dashboard/context/TankContext";
import { downloadCsv } from "@/utils/downloadCsv";
import { deriveTankAlerts } from "@/features/dashboard/lib/alerts";
import {
  alertCsvRows,
  alertFilterCounts,
  alertIdentity,
  buildAlertLogView,
  groupAlertsByTank,
  type AlertFilter,
} from "@/features/dashboard/lib/alerts-view-model";
import { useThresholdSettings } from "@/features/dashboard/hooks/useThresholdSettings";
import { DashboardViewSkeleton, DashboardErrorState, DashboardEmptyState } from "@/features/dashboard/components/DashboardStates";
import type { AlertItem } from "@/types";

const filterOptions: { value: AlertFilter; label: string }[] = [
  { value: "all", label: "All events" },
  { value: "warning", label: "Warnings" },
  { value: "info", label: "Information" },
];

const filterButtonClass = (active: boolean) =>
  "min-h-10 rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ep-primary)] " +
  (active
    ? "border-[var(--ep-primary)] bg-[var(--ep-accent-tint)] text-[var(--ep-primary)]"
    : "border-[var(--ep-line)] bg-[var(--ep-surface)] text-[var(--ep-text-muted)] hover:text-[var(--ep-text)]");

function EventGroup({
  id,
  title,
  dotClass,
  alerts,
  keyPrefix,
}: {
  id: string;
  title: string;
  dotClass: string;
  alerts: AlertItem[];
  keyPrefix: string;
}) {
  if (alerts.length === 0) return null;
  return (
    <section aria-labelledby={id}>
      <div className="mb-1 flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dotClass}`} />
        <h2 id={id} className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ep-text)]">
          {title}
        </h2>
        <span className="text-[11px] text-[var(--ep-text-muted)]">{alerts.length}</span>
      </div>
      {alerts.map((alert, index) => (
        <AlertRow key={`${keyPrefix}-${alert.title}-${alert.detail}-${alert.time}-${index}`} {...alert} />
      ))}
    </section>
  );
}

export function AlertsView() {
  const navigate = useNavigate();
  const { tanks, alertsLog, resolvedAlerts, loading, error } = useTanks();
  // Subscribing re-runs the memo below when limits change on the Water Quality page.
  const [thresholds] = useThresholdSettings();
  const [filter, setFilter] = useState<AlertFilter>("all");
  const [search, setSearch] = useState("");
  const [acknowledged, setAcknowledged] = useState<Set<string>>(() => new Set());

  const liveAlerts = useMemo(() => deriveTankAlerts(tanks), [tanks, thresholds]);
  const warningEvents = useMemo(() => alertsLog.filter((alert) => alert.icon === "warn"), [alertsLog]);
  const infoEvents = useMemo(() => alertsLog.filter((alert) => alert.icon === "info"), [alertsLog]);
  const affectedTanks = useMemo(() => groupAlertsByTank(liveAlerts, tanks), [liveAlerts, tanks]);
  const counts = useMemo(
    () => alertFilterCounts(liveAlerts, warningEvents, infoEvents, alertsLog.length),
    [liveAlerts, warningEvents, infoEvents, alertsLog.length],
  );
  const logView = useMemo(
    () => buildAlertLogView({ liveAlerts, warningEvents, infoEvents, filter, search, acknowledged }),
    [liveAlerts, warningEvents, infoEvents, filter, search, acknowledged],
  );

  const markReviewed = useCallback((key: string) => {
    setAcknowledged((current) => new Set(current).add(key));
  }, []);
  const undoReviewed = useCallback((key: string) => {
    setAcknowledged((current) => {
      const next = new Set(current);
      next.delete(key);
      return next;
    });
  }, []);

  if (loading) return <DashboardViewSkeleton variant="alerts" />;

  if (error && tanks.length === 0 && alertsLog.length === 0) {
    return (
      <DashboardErrorState
        title="Alerts unavailable"
        description={error}
      />
    );
  }

  const openCount = liveAlerts.length;
  const reviewedCount = liveAlerts.filter((alert) => acknowledged.has(alertIdentity(alert))).length;
  const needsReviewCount = Math.max(0, liveAlerts.length - reviewedCount);
  const normalizedSearch = search.trim();
  const { pendingLive, reviewedLive, visibleCount } = logView;

  const openTank = (tankId?: string) => {
    if (!tankId) return;
    window.sessionStorage.setItem("ecoprawn.dashboard.selected-tank", tankId);
    void navigate({ to: "/dashboard/water" });
  };

  return (
    <div className="dashboard-alerts-page">
      {error && (
        <div className="mb-4">
          <DashboardErrorState
            title="Some alert data may be out of date"
            description={error}
          />
        </div>
      )}
      <DashboardPageHeader
        eyebrow="Facility monitoring"
        title="Alerts"
        description="Active warnings and recent events."
        actions={<>
        <button type="button" onClick={() => {
          downloadCsv(`ecoprawn-alerts-${new Date().toISOString().slice(0, 10)}.csv`, ["Category", "Title", "Details", "Time"], alertCsvRows(liveAlerts, alertsLog));
        }} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--ep-line)] bg-[var(--ep-surface)] px-3 text-xs font-semibold text-[var(--ep-primary)] transition-colors hover:bg-[var(--ep-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ep-primary)]">
          <span aria-hidden="true">↓</span> Export alerts
        </button>
        </>}
      />

      <KpiGrid label="Alert summary">
        <KpiCard
          label="Open Alerts"
          value={String(openCount)}
          unit="active"
          delta={openCount === 0 ? "No active warnings" : "Out-of-range readings"}
          deltaTone={openCount === 0 ? "ok" : "warn"}
        />
        <KpiCard label="Resolved Alerts" value={String(resolvedAlerts)} unit="resolved" delta="Past events" deltaTone="ok" />
        <KpiCard label="Needs review" value={String(needsReviewCount)} unit="active" delta={needsReviewCount === 0 ? "All warnings reviewed" : "Still need attention"} deltaTone={needsReviewCount === 0 ? "ok" : "warn"} />
      </KpiGrid>

      <div className="mb-5">
        <Panel title="Tank attention overview" badge={`${affectedTanks.length} affected`}>
          {affectedTanks.length ? (
            <div className="space-y-2">
              <p className="mb-3 text-xs text-[var(--ep-text-muted)]">Grouped by tank.</p>
              {affectedTanks.map((group) => (
                <div key={group.tankId} className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--ep-line)] bg-[var(--ep-surface)] px-3 py-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {group.tankNumber && (
                        <span className="rounded-md border border-[var(--ep-line)] bg-[var(--ep-bg)] px-1.5 py-0.5 ep-font-mono text-[10px] font-bold text-[var(--ep-primary)]">{group.tankNumber}</span>
                      )}
                      <span className="text-sm font-semibold text-[var(--ep-text)]">{group.tankName}</span>
                      <span className="rounded-full bg-[var(--ep-status-warning)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--ep-status-warning)]">{group.alerts.length} parameter warning{group.alerts.length === 1 ? "" : "s"}</span>
                    </div>
                    <p className="mt-1 break-words text-xs text-[var(--ep-text-muted)]">{group.alerts.map(alert => alert.title).join(" · ")}</p>
                  </div>
                  <button type="button" onClick={() => openTank(group.tankId)} className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-[var(--ep-line)] px-3 text-xs font-semibold text-[var(--ep-primary)] transition-colors hover:bg-[var(--ep-tint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ep-primary)]">Inspect tank <Icon name="arrow-right" size={13} /></button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[var(--ep-line)] bg-[var(--ep-bg)] px-4 py-6 text-center">
              <p className="text-sm font-semibold text-[var(--ep-text)]">No tanks currently need attention</p>
              <p className="mt-1 text-xs text-[var(--ep-text-muted)]">Alerts appear when readings leave their limits.</p>
            </div>
          )}
        </Panel>
      </div>

      <div className="mb-5">
        <Panel title="Alert composition" badge="current event mix">
          <DonutChart items={[
            { label: "Live alerts", value: liveAlerts.length, color: "var(--ep-status-danger)" },
            { label: "Warning events", value: warningEvents.length, color: "var(--ep-status-warning)" },
            { label: "Information", value: infoEvents.length, color: "var(--ep-status-info)" },
          ]} unit="events" emptyLabel="No alerts or events recorded." />
        </Panel>
      </div>

      <Panel title="Alert & Event Log" badge={`${visibleCount} shown`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter alerts">
            {filterOptions.map((option) => {
              const selected = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(option.value)}
                  className={filterButtonClass(selected)}
                >
                  {option.label}
                  <span className="ml-1.5 tabular-nums opacity-75">{counts[option.value]}</span>
                </button>
              );
            })}
          </div>
          <label className="flex min-h-10 min-w-[220px] items-center gap-2 rounded-xl border border-[var(--ep-line)] bg-[var(--ep-surface)] px-3 text-xs text-[var(--ep-text-muted)]">
            <Icon name="search" size={14} />
            <span className="sr-only">Search alerts</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search alerts…" className="min-w-0 flex-1 bg-transparent text-[var(--ep-text)] outline-none placeholder:text-[var(--ep-text-muted)]" />
          </label>
        </div>

        {visibleCount > 0 ? (
          <div className="space-y-5">
            {pendingLive.length > 0 && (
              <section aria-labelledby="active-alerts-heading">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--ep-status-danger)]" />
                  <h2 id="active-alerts-heading" className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ep-text)]">
                    Needs review
                  </h2>
                  <span className="text-[11px] text-[var(--ep-text-muted)]">{pendingLive.length}</span>
                  <span className="text-[11px] text-[var(--ep-text-muted)]">Active sensor warnings</span>
                </div>
                <div className="space-y-2">
                  {pendingLive.map((alert, index) => {
                    const key = alertIdentity(alert);
                    return <AlertRow key={`live-${key}-${index}`} {...alert} acknowledged={false} onViewTank={() => openTank(alert.tankId)} onAcknowledge={() => markReviewed(key)} />;
                  })}
                </div>
              </section>
            )}

            {reviewedLive.length > 0 && (
              <section aria-labelledby="reviewed-alerts-heading">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--ep-text-muted)]" />
                  <h2 id="reviewed-alerts-heading" className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--ep-text)]">
                    Reviewed · still active
                  </h2>
                  <span className="text-[11px] text-[var(--ep-text-muted)]">{reviewedLive.length}</span>
                </div>
                <div className="space-y-2">
                  {reviewedLive.map((alert, index) => {
                    const key = alertIdentity(alert);
                    return <AlertRow key={`reviewed-${key}-${index}`} {...alert} acknowledged onViewTank={() => openTank(alert.tankId)} onAcknowledge={() => undoReviewed(key)} />;
                  })}
                </div>
                <p className="mt-2 text-[11px] text-[var(--ep-text-muted)]">Reviewing does not clear an alert. It stays active until readings return to range.</p>
              </section>
            )}

            <EventGroup
              id="warning-events-heading"
              title="Warning events"
              dotClass="bg-[var(--ep-status-warning)]"
              alerts={logView.warningEvents}
              keyPrefix="warning"
            />
            <EventGroup
              id="info-events-heading"
              title="Informational events"
              dotClass="bg-[var(--ep-primary)]"
              alerts={logView.infoEvents}
              keyPrefix="info"
            />
          </div>
        ) : (
          <DashboardEmptyState
            title={normalizedSearch ? "No matching alerts" : filter === "warning" ? "No warning events" : "No informational events"}
            description={normalizedSearch ? "Try another search term or clear your search." : filter === "warning" ? "No active or logged warnings." : "System updates will appear here."}
          />
        )}
      </Panel>
    </div>
  );
}