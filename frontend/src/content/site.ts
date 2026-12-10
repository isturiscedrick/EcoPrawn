export const objectives = [
  {
    num: "01",
    title: "Indoor farm management",
    body: "Connect monitoring, equipment, and feeding records.",
  },
  {
    num: "02",
    title: "Water Quality Oversight",
    body: "Track five water parameters against configured thresholds.",
  },
  {
    num: "03",
    title: "Precision Feeding",
    body: "Use approved schedules, daily caps, and a manual pause.",
  },
  {
    num: "04",
    title: "Camera assessment",
    body: "Qualified captures estimate size and weight; biomass needs an approved count.",
  },
  {
    num: "05",
    title: "Coordinated Production Management",
    body: "Bring readings, alerts, feeding, and water routing into one workflow.",
  },
];

export const features = [
  {
    index: "01",
    title: "Hardware",
    points: [
      { bold: "Prototype setup —", body: "an ESP32 connects selected sensors, relays, feeder, and aeration equipment." },
    ],
  },
  {
    index: "02",
    title: "Water sensors",
    points: [
      { bold: "Five parameters —", body: "DO, pH, temperature, salinity, and water level support threshold alerts." },
    ],
  },
  {
    index: "03",
    title: "Camera assessment",
    points: [
      { bold: "Qualified captures —", body: "an overhead camera estimates size and weight from a scale-marked tray. Biomass needs an approved count." },
      { bold: "Measured response —", body: "low measured DO can trigger backup aeration and an operator alert; forecasts advise only." },
    ],
  },
  {
    index: "04",
    title: "Precision feeding",
    points: [
      { bold: "Controlled schedules —", body: "daily caps, dispensing records, and a manual pause support feeding. Waste savings are unproven." },
    ],
  },
  {
    index: "05",
    title: "Water routing",
    points: [
      { bold: "Exchange discharge —", body: "scheduled valves route water to holding or irrigation. Wetland trials are deferred; safety must be tested." },
    ],
  },
];

export const inScope = [
  { title: "Water monitoring", body: "Five sensor types track water conditions against configured thresholds." },
  { title: "Camera assessment", body: "Qualified captures estimate size and weight; biomass needs an approved count." },
  { title: "Precision feeding", body: "Schedules, daily caps, dispensing records, and a manual pause guide feed delivery." },
  { title: "Measured aeration response", body: "Low measured DO can trigger backup aeration and an operator alert." },
  { title: "Contained water routing", body: "Route exchange water to holding or irrigation; wetland trials are deferred." },
];

export const outOfScope = [
  { title: "Disease diagnosis", body: "The system does not diagnose or prevent shrimp disease." },
  { title: "Forecast control", body: "Forecasts are advisory; they do not control feeding or aeration." },
  { title: "Unverified biomass", body: "Biomass needs an approved stock count; weight needs a qualified capture." },
  { title: "Wetland discharge", body: "Wetland and mangrove trials are deferred. Discharge safety must be tested." },
];

