import type { AlertItem } from "@/types";
import type { Tank } from "@/features/dashboard/context/TankContext";

export type AlertFilter = "all" | "warning" | "info";

type Searchable = { title?: string; detail?: string; tank?: string };

/** Stable identity for "mark as reviewed" tracking. */
export const alertIdentity = (alert: { title?: string; detail?: string }) =>
  `${alert.title ?? ""}::${alert.detail ?? ""}`;

export interface TankAttentionGroup {
  tankId: string;
  tankNumber: string;
  tankName: string;
  alerts: AlertItem[];
}

/** Groups live alerts by tank, most affected tank first. */
export function groupAlertsByTank(
  liveAlerts: AlertItem[],
  tanks: Pick<Tank, "id" | "name">[],
): TankAttentionGroup[] {
  const groups = new Map<string, TankAttentionGroup>();
  for (const alert of liveAlerts) {
    if (!alert.tankId) continue;
    const existing = groups.get(alert.tankId);
    if (existing) {
      existing.alerts.push(alert);
      continue;
    }
    const tankIndex = tanks.findIndex((t) => t.id === alert.tankId);
    groups.set(alert.tankId, {
      tankId: alert.tankId,
      tankNumber: tankIndex >= 0 ? `#${String(tankIndex + 1).padStart(2, "0")}` : "",
      tankName: tanks[tankIndex]?.name ?? "Tank",
      alerts: [alert],
    });
  }
  return [...groups.values()].sort(
    (a, b) => b.alerts.length - a.alerts.length || a.tankName.localeCompare(b.tankName),
  );
}

export interface AlertLogView {
  pendingLive: AlertItem[];
  reviewedLive: AlertItem[];
  warningEvents: AlertItem[];
  infoEvents: AlertItem[];
  visibleCount: number;
}

interface AlertLogInput {
  liveAlerts: AlertItem[];
  warningEvents: AlertItem[];
  infoEvents: AlertItem[];
  filter: AlertFilter;
  search: string;
  acknowledged: Set<string>;
}

/** Applies the type filter, text search and reviewed split to the alert log. */
export function buildAlertLogView({
  liveAlerts,
  warningEvents,
  infoEvents,
  filter,
  search,
  acknowledged,
}: AlertLogInput): AlertLogView {
  const query = search.trim().toLowerCase();
  const matches = (alert: Searchable) =>
    !query ||
    `${alert.title ?? ""} ${alert.detail ?? ""} ${alert.tank ?? ""}`.toLowerCase().includes(query);

  const live = (filter === "info" ? [] : liveAlerts).filter(matches);
  const warnings = (filter === "info" ? [] : warningEvents).filter(matches);
  const infos = (filter === "warning" ? [] : infoEvents).filter(matches);

  return {
    pendingLive: live.filter((alert) => !acknowledged.has(alertIdentity(alert))),
    reviewedLive: live.filter((alert) => acknowledged.has(alertIdentity(alert))),
    warningEvents: warnings,
    infoEvents: infos,
    visibleCount: live.length + warnings.length + infos.length,
  };
}

export function alertFilterCounts(
  liveAlerts: AlertItem[],
  warningEvents: AlertItem[],
  infoEvents: AlertItem[],
  logLength: number,
): Record<AlertFilter, number> {
  return {
    all: liveAlerts.length + logLength,
    warning: liveAlerts.length + warningEvents.length,
    info: infoEvents.length,
  };
}

export function alertCsvRows(liveAlerts: AlertItem[], alertsLog: AlertItem[]): string[][] {
  return [
    ...liveAlerts.map((alert) => ["Active warning", alert.title, alert.detail, alert.time]),
    ...alertsLog.map((alert) => [
      alert.icon === "warn" ? "Warning event" : "Information",
      alert.title,
      alert.detail,
      alert.time,
    ]),
  ];
}