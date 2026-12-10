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
    title: "Water monitoring",
    description: "Track five water parameters against configured thresholds.",
    detail: "DO · pH · temperature · salinity · level",
  },
  {
    icon: "camera",
    category: "02 / Assess",
    title: "Camera assessment",
    description: "Review qualified camera estimates for shrimp size and weight.",
    detail: "Biomass needs an approved stock count",
  },
  {
    icon: "utensils",
    category: "03 / Feed",
    title: "Precision feeding",
    description: "Plan feed with approved schedules, daily caps, and a manual pause.",
    detail: "Waste savings remain unproven",
  },
];
