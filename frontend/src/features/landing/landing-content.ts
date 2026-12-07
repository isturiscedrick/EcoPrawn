import type { IconName } from "@/components/ui/Icon";

export const platformCapabilities: {
  icon: IconName;
  category: string;
  title: string;
  description: string;
  detail: string;
}[] = [
  {
    icon: "waves",
    category: "01 / Monitor",
    title: "Water quality",
    description: "View five sensor readings, compare them with configured thresholds, and review water history.",
    detail: "DO · pH · temperature · salinity · level",
  },
  {
    icon: "camera",
    category: "02 / Understand",
    title: "Growth vision",
    description: "Follow recorded shrimp scans, body measurements, biomass and population estimates, and growth trends.",
    detail: "Camera-based growth records",
  },
  {
    icon: "utensils",
    category: "03 / Plan",
    title: "Feeding operations",
    description: "Review daily feeding cycles and compare feed dispensed with each tank’s target.",
    detail: "Schedule · allocation · feed use",
  },
  {
    icon: "tank-stack",
    category: "04 / Manage",
    title: "Tank operations",
    description: "Manage tank records, stocking data, water status, and connected ESP32 equipment.",
    detail: "Tank-level facility overview",
  },
  {
    icon: "bell-ring",
    category: "05 / Respond",
    title: "Alerts and analytics",
    description: "Review threshold alerts and compare water, growth, and feeding trends across the farm.",
    detail: "Events · trends · history",
  },
  {
    icon: "leaf",
    category: "06 / Treat",
    title: "Biofloc and effluent",
    description: "Track treatment metrics and review effluent routing activity.",
    detail: "Treatment · discharge",
  },
];

/** Ordered process steps shown in the landing page's sustainability section. */
export const STEPS: { step: string; title: string; body: string; icon: IconName }[] = [
  {
    step: "01",
    title: "Sense",
    icon: "activity",
    body: "Five sensors stream water readings around the clock.",
  },
  {
    step: "02",
    title: "Analyze",
    icon: "eye",
    body: "Cameras estimate shrimp growth and biomass without handling.",
  },
  {
    step: "03",
    title: "Act",
    icon: "zap",
    body: "Aerators start automatically. Feed follows biomass.",
  },
  {
    step: "04",
    title: "Return",
    icon: "leaf",
    body: "Treated wastewater is routed to mangrove and wetland.",
  },
];
