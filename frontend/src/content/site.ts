export const objectives = [
  {
    num: "01",
    title: "Water monitoring",
    body: "Track five water parameters and respond to threshold alerts.",
  },
  {
    num: "02",
    title: "Camera assessment",
    body: "Qualified images estimate shrimp size and weight.",
  },
  {
    num: "03",
    title: "Precision feeding",
    body: "Use approved schedules, daily caps, and a manual pause.",
  },
];
export const features = [
  {
    index: "01",
    title: "Water monitoring",
    points: [
      { bold: "Five parameters —", body: "DO, pH, temperature, salinity, and water level support threshold alerts." },
    ],
  },
  {
    index: "02",
    title: "Camera assessment",
    points: [
      { bold: "Qualified captures —", body: "an overhead camera estimates size and weight from a scale-marked tray." },
    ],
  },
  {
    index: "03",
    title: "Precision feeding",
    points: [
      { bold: "Controlled schedules —", body: "daily caps, dispensing records, and a manual pause support feeding." },
    ],
  },
];

export const inScope: { title: string; body: string }[] = [
  {
    title: "Water monitoring",
    body: "Dissolved oxygen, pH, temperature, salinity, and water level are checked against configured thresholds.",
  },
  {
    title: "Camera assessment",
    body: "An overhead camera estimates shrimp size and weight from qualified captures on a scale-marked tray.",
  },
  {
    title: "Precision feeding",
    body: "Feeding uses approved schedules, daily caps, dispensing records, and a manual pause.",
  },
  {
    title: "Controlled water exchange",
    body: "Collected water is routed to holding or irrigation.",
  },
];

export const outOfScope: { title: string; body: string }[] = [
  {
    title: "Biomass without a stock count",
    body: "Biomass estimates require an approved stock count.",
  },
  {
    title: "Wetland and mangrove trials",
    body: "These trials are deferred, and discharge safety must be tested first.",
  },
  {
    title: "Proven waste savings",
    body: "Feed-waste savings remain unproven.",
  },
  {
    title: "Forecast-driven control",
    body: "Forecasts are advisory only; they do not control feeding or aeration.",
  },
];