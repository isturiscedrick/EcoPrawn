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
    description: "Track five water parameters against configured thresholds.",
    detail: "DO · pH · temperature · salinity · level",
  },
  {
    icon: "camera",
    category: "02 / Understand",
    title: "Camera assessment",
    description: "Review qualified camera estimates for shrimp size and weight.",
    detail: "Biomass needs an approved stock count",
  },
  {
    icon: "utensils",
    category: "03 / Plan",
    title: "Feeding operations",
    description: "Plan feed with approved schedules, daily caps, and a manual pause.",
    detail: "Waste savings remain unproven",
  },
  {
    icon: "tank-stack",
    category: "04 / Manage",
    title: "Tank operations",
    description: "Keep tank, stocking, sensor, and ESP32 records together.",
    detail: "Tank-level facility overview",
  },
  {
    icon: "bell-ring",
    category: "05 / Respond",
    title: "Alerts and analytics",
    description: "See threshold alerts and farm trends; forecasts remain advisory.",
    detail: "Measured alerts · trends · forecasts",
  },
  {
    icon: "leaf",
    category: "06 / Treat",
    title: "Biofloc and effluent",
    description: "Route exchange water to holding or irrigation. Wetland trials are future work.",
    detail: "Contained routing · holding · irrigation",
  },
];

/** Ordered monitoring and response steps shown on the landing page. */
export const STEPS: { step: string; title: string; body: string; icon: IconName }[] = [
  {
    step: "01",
    title: "Monitor",
    icon: "activity",
    body: "Track DO, pH, temperature, salinity, and water level against configured thresholds.",
  },
  {
    step: "02",
    title: "Assess",
    icon: "eye",
    body: "Review qualified camera estimates for shrimp size and weight. Biomass needs an approved stock count.",
  },
  {
    step: "03",
    title: "Respond",
    icon: "zap",
    body: "Low measured DO can trigger backup aeration and alert the operator. Forecasts remain advisory.",
  },
  {
    step: "04",
    title: "Route",
    icon: "leaf",
    body: "Route exchange water to holding or irrigation; wetland and mangrove trials are deferred.",
  },
];
