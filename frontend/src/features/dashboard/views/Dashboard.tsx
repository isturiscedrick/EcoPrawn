import { useMemo, useState } from "react";
import { DashboardErrorState, DashboardLoadingState } from "@/features/dashboard/components/DashboardStates";
import { KpiCard, KpiGrid } from "@/features/dashboard/components/DashboardPrimitives";
import { RecentActivityPanel } from "@/features/dashboard/components/RecentActivityPanel";
import { DashboardPageHeader } from "@/features/dashboard/components/DashboardPageHeader";
import { TankSnapshotSection } from "@/features/dashboard/components/TankSnapshotSection";
import { useTanks } from "@/features/dashboard/context/TankContext";
import { useThresholdSettings } from "@/features/dashboard/hooks/useThresholdSettings";
import { buildRecentDashboardActivity } from "@/features/dashboard/lib/dashboard-activity";
import { rangeStatus } from "@/features/dashboard/lib/thresholds";
import {
  filterDashboardTanks,
  formatDashboardMetric,
  getDashboardMetrics,
  type DashboardStatusFilter,
} from "@/features/dashboard/lib/dashboard-metrics";

export function Dashboard() {
  const {
    tanks,
    waterHistory = [],
    visionScanLog = [],
    loading,
    error,
  } = useTanks();
  const [limits] = useThresholdSettings();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<DashboardStatusFilter>("all");

  const visibleTanks = useMemo(
    () => filterDashboardTanks(tanks, search, statusFilter),
    [tanks, search, statusFilter],
  );

  const metrics = useMemo(
    () => getDashboardMetrics(visibleTanks),
    [visibleTanks],
  );

  const healthyCount = useMemo(
    () => visibleTanks.filter((t) => t.hasWaterReadings && t.status === "ok").length,
    [visibleTanks],
  );

  const attentionCount = useMemo(
    () => visibleTanks.filter((t) => t.hasWaterReadings && t.status !== "ok").length,
    [visibleTanks],
  );

  const totalPopulation = useMemo(
    () => visibleTanks.reduce((sum, t) => sum + (t.population || 0), 0),
    [visibleTanks],
  );

  const recentActivity = useMemo(
    () => buildRecentDashboardActivity(tanks, waterHistory, visionScanLog),
    [tanks, waterHistory, visionScanLog],
  );

  if (loading) return <DashboardLoadingState />;

  if (error && tanks.length === 0) {
    return (
      <DashboardErrorState
        title="Dashboard data unavailable"
        description={error}
      />
    );
  }

  const { dissolvedOxygen, temperature } = limits;
  const doOk =
    metrics.avgDo !== null && rangeStatus(metrics.avgDo, dissolvedOxygen.min) === "ok";
  const tempOk =
    metrics.avgTemp !== null &&
    rangeStatus(metrics.avgTemp, temperature.min, temperature.max) === "ok";

  return (
    <>
      <DashboardPageHeader
        eyebrow="Facility overview"
        title="Dashboard"
        description="Live facility status and tank performance."
      />

      <KpiGrid label="Facility snapshot metrics">
        <KpiCard
          icon="tank-stack"
          label="Active Tanks"
          value={String(metrics.count)}
          unit="tanks"
          delta={`${healthyCount} nominal · ${attentionCount} attention`}
          deltaTone={attentionCount > 0 ? "warn" : "ok"}
        />
        <KpiCard
          icon="package"
          label="Total Biomass"
          value={metrics.biomass.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
          unit="kg"
          delta={`${totalPopulation.toLocaleString()} prawns stocked`}
          deltaTone="ok"
        />
        <KpiCard
          icon="waves"
          label="Mean Dissolved Oxygen"
          value={formatDashboardMetric(metrics.avgDo)}
          unit="mg/L"
          delta={metrics.avgDo === null ? "No readings" : `${doOk ? "In range" : "Out of range"} (≥ ${dissolvedOxygen.min} mg/L)`}
          deltaTone={doOk ? "ok" : "warn"}
        />
        <KpiCard
          icon="thermometer"
          label="Mean Temperature"
          value={formatDashboardMetric(metrics.avgTemp)}
          unit="°C"
          delta={metrics.avgTemp === null ? "No readings" : `${tempOk ? "In range" : "Out of range"} (${temperature.min}–${temperature.max} °C)`}
          deltaTone={tempOk ? "ok" : "warn"}
        />
      </KpiGrid>

      <TankSnapshotSection
        tanks={visibleTanks}
        search={search}
        statusFilter={statusFilter}
        onSearchChange={setSearch}
        onStatusFilterChange={setStatusFilter}
      />

      <RecentActivityPanel activities={recentActivity} />
    </>
  );
}