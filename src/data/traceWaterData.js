export const WATER_STANDARDS = [
  {
    id: "stp",
    name: "Treated STP water",
    ratePerKL: 115,
    dispatchHours: "1.5 – 2.5 hrs",
    badge: "MPCB Grade-A",
  },
  {
    id: "potable",
    name: "Potable bulk water",
    ratePerKL: 210,
    dispatchHours: "2.0 – 3.5 hrs",
    badge: "IS 10500",
  },
  {
    id: "packaged",
    name: "Packaged water",
    ratePerKL: 340,
    dispatchHours: "2.5 – 4.0 hrs",
    badge: "Batch Sealed",
  },
];

export const COMMERCIAL_APPLICATIONS = [
  "Construction and curing",
  "RMC batching",
  "Industrial cooling and washing",
  "Commercial estates and flushing",
  "Hospitality and residential societies",
  "Enterprise canteens and events",
];

export const VOLUME_OPTIONS = [
  { kl: 10, label: "10 KL, 1 tanker", freightBase: 1450 },
  { kl: 20, label: "20 KL, 1 tanker", freightBase: 1890 },
  { kl: 30, label: "30 KL, 3 tankers", freightBase: 2850 },
  { kl: 50, label: "50 KL, bulk multi-drop", freightBase: 4450 },
  { kl: 100, label: "100 KL, daily SLA plan", freightBase: 8200 },
];

export const DELIVERY_ZONES = [
  { id: "thane", label: "Thane / Ghodbunder, Mumbai or Thane", surcharge: 0 },
  { id: "central", label: "Andheri / BKC, Mumbai", surcharge: 350 },
  { id: "navi", label: "Navi Mumbai / Turbhe, MMR", surcharge: 250 },
  { id: "south", label: "South Mumbai / Worli, Mumbai", surcharge: 600 },
  { id: "panvel", label: "Panvel / Taloja, MMR", surcharge: 450 },
];

export const WATER_TYPES_LIST = [
  {
    id: "stp",
    title: "Treated STP water",
    description:
      "Recycled, certified water from approved sewage treatment plants. Built for construction, cooling, flushing and landscaping where potable quality isn't needed.",
    cta: "Request a quote",
    actionType: "quote",
    standardId: "stp",
  },
  {
    id: "potable",
    title: "Potable bulk water",
    description:
      "Lab-tested drinking-grade water in bulk for residential societies, hospitality and commercial estates.",
    cta: "Request a quote",
    actionType: "quote",
    standardId: "potable",
  },
  {
    id: "stations",
    title: "Filling stations",
    description:
      "Verified filling points across Mumbai and Thane with digital gate logs and QR check-in, so tankers load from sources you can name.",
    cta: "View stations",
    actionType: "stations",
  },
  {
    id: "packaged",
    title: "Packaged water",
    description:
      "Sealed, batch-labelled supply for enterprise canteens, events and sites that need ready-to-use water.",
    cta: "Request a quote",
    actionType: "quote",
    standardId: "packaged",
  },
];

export const CHECKPOINTS = [
  {
    step: 1,
    title: "Verified source allocation",
    description:
      "Each batch is tied to a named, approved plant before a tanker is dispatched.",
  },
  {
    step: 2,
    title: "Dual-seller RFQ",
    description:
      "Two sellers quote every request, so you see a fair price and a backup source.",
  },
  {
    step: 3,
    title: "Segregated logistics and seal",
    description:
      "Dedicated tankers, cleaned between loads and locked with a tamper-evident seal.",
  },
  {
    step: 4,
    title: "Digital gate receipt",
    description:
      "Your gate team scans the seal, logs the trip and attaches the test result.",
  },
];

export const ENTERPRISE_SITES = [
  {
    title: "Construction and real estate",
    description:
      "Steady supply across multiple sites, with one invoice and one audit trail.",
  },
  {
    title: "RMC batching plants",
    description:
      "Low-TDS water that holds your mix specification, delivered on schedule.",
  },
  {
    title: "Industrial and process",
    description:
      "Treated water for cooling, washing and process use, with test reports attached.",
  },
  {
    title: "Commercial estates",
    description:
      "Potable and flushing water for malls, offices and campuses, on a contract.",
  },
];

export const QUALITY_PILLARS = [
  {
    title: "Pre-dispatch lab gate",
    description:
      "Samples are tested against your specification. A failed batch never leaves the plant.",
  },
  {
    title: "Physical fleet segregation",
    description:
      "Tankers are assigned to one water type, so there is no mixing between loads.",
  },
  {
    title: "Digital custody records",
    description:
      "Seal numbers, trip logs and certificates stay linked to each delivery.",
  },
];

export const PARTNER_TIERS = [
  {
    id: "plant",
    title: "STP and plant operators",
    description:
      "Sell surplus treated water to verified buyers with fair, dual-quoted pricing.",
    cta: "Enquire as a plant",
    roleName: "STP & Plant Operators",
  },
  {
    id: "fleet",
    title: "Tanker fleet transporters",
    description:
      "Get steady trips on a dedicated route plan, with prompt digital settlement.",
    cta: "Register your fleet",
    roleName: "Tanker Fleet Transporters",
  },
  {
    id: "station",
    title: "Filling station depots",
    description:
      "List your station, get QR check-in and attract tankers that need a trusted point.",
    cta: "Register your station",
    roleName: "Filling Station Depots",
  },
];

export const FILLING_HUBS = [
  {
    code: "MMR-HUB-01",
    name: "Thane Kolshet Automated STP Hub",
    zone: "Thane West",
    grade: "Treated STP Grade-A",
    capacity: "180 KL/day available",
    status: "Operational",
    turnaround: "11 mins avg",
  },
  {
    code: "MMR-HUB-04",
    name: "Turbhe MIDC Industrial Hydrant",
    zone: "Navi Mumbai",
    grade: "Potable IS 10500 & STP",
    capacity: "320 KL/day available",
    status: "Operational",
    turnaround: "9 mins avg",
  },
  {
    code: "MMR-HUB-07",
    name: "Andheri East Marol Telemetry Bay",
    zone: "Western Suburbs / BKC",
    grade: "Potable Bulk & Utility",
    capacity: "145 KL/day available",
    status: "Operational",
    turnaround: "14 mins avg",
  },
  {
    code: "MMR-HUB-11",
    name: "Ghodbunder Road Infra Station",
    zone: "Thane / Mira-Bhayandar",
    grade: "Treated STP Construction Grade",
    capacity: "260 KL/day available",
    status: "High Demand",
    turnaround: "15 mins avg",
  },
  {
    code: "MMR-HUB-15",
    name: "Taloja Phase-II Bulk Terminal",
    zone: "Panvel / Taloja MIDC",
    grade: "Industrial Cooling & Process",
    capacity: "210 KL/day available",
    status: "Operational",
    turnaround: "10 mins avg",
  },
];

export const LAB_CERTIFICATE = {
  sampleId: "TW-408-MMR-2026",
  batchDate: "01 Dec 2026 • 06:30 IST",
  sourcePlant: "Thane West Tertiary STP #04",
  standard: "MPCB Grade-A / IS 10500 Verification",
  ph: "7.3",
  tds: "184 mg/L",
  turbidity: "1.2 NTU",
  status: "Cleared for dispatch",
  metrics: [
    { label: "pH Level", value: "7.3", limit: "6.5 – 8.5" },
    {
      label: "Total Dissolved Solids (TDS)",
      value: "184 mg/L",
      limit: "< 500 mg/L",
    },
    { label: "Turbidity", value: "1.2 NTU", limit: "< 5 NTU" },
    {
      label: "Total Suspended Solids (TSS)",
      value: "4.8 mg/L",
      limit: "< 10 mg/L",
    },
    {
      label: "Chemical Oxygen Demand (COD)",
      value: "14.2 mg/L",
      limit: "< 50 mg/L",
    },
    { label: "Residual Chlorine", value: "0.4 mg/L", limit: "0.2 – 0.8 mg/L" },
  ],
};
