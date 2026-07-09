// lib/vehicles-data.ts
// Vehicle data for MAA Transport Fleet & Machinery Gallery.
// Swap [Add capacity] placeholders and image paths with real fleet data before publishing.

export type VehicleVariant = {
  id: string;
  label: string;
  image: string;
  note?: string; // capacity/spec placeholder
};

export type VehicleGroup =
  | "Earthmoving & Loading"
  | "Compaction"
  | "Hauling & Transport"
  | "Paving"
  | "Utility & Towing";

export type VehicleCategory = {
  id: string;
  name: string;
  group: VehicleGroup;
  shortTag: string;
  description: string;
  coverImage: string;
  variants: VehicleVariant[]; // empty = single-photo carousel using coverImage
};

export const vehicles: VehicleCategory[] = [
  {
    id: "trailer",
    name: "Trailer",
    group: "Hauling & Transport",
    shortTag: "2 types available",
    description:
      "Heavy-duty trailers for transporting oversized and heavyweight machinery, equipment, and materials — available on rental or contractual basis.",
    coverImage: "/vehicles/trailer/trailer-01.jpg",
    variants: [
      {
        id: "trailer-lowboy",
        label: "Lowboy / Flatbed Trailer",
        image: "/vehicles/trailer/trailer-01.jpg",
        note: "Heavy equipment transport",
      },
      {
        id: "trailer-skeletal",
        label: "Skeletal Flatbed Trailer",
        image: "/vehicles/trailer/trailer-02.jpg",
        note: "Container & cargo transport",
      },
    ],
  },
  {
    id: "self-loading-mixer",
    name: "Self-Loading Mixer",
    group: "Hauling & Transport",
    shortTag: "2 variants available",
    description:
      "Self-loading concrete mixer that batches, mixes, and discharges concrete on-site — no batching plant needed. Ideal for remote and fast-paced construction projects.",
    coverImage: "/vehicles/self-loading-mixer/slm-01.png",
    variants: [
      {
        id: "slm-schwing",
        label: "Schwing Stetter SBE 2.1",
        image: "/vehicles/self-loading-mixer/slm-01.png",
        note: "2.1 m³ drum capacity",
      },
      {
        id: "slm-site",
        label: "Site-Ready Mixer",
        image: "/vehicles/self-loading-mixer/slm-02.png",
        note: "Heavy-duty site use",
      },
    ],
  },
  {
    id: "dumper",
    name: "Dumper",
    group: "Hauling & Transport",
    shortTag: "4 configurations available",
    description:
      "Heavy-duty tipper trucks for hauling soil, debris, and aggregate — choose the wheel configuration that matches your load and site access.",
    coverImage: "/vehicles/dumper/cover.jpg",
    variants: [
      {
        id: "dumper-10w",
        label: "10-Wheeler",
        image: "/vehicles/dumper/10-wheeler.png",
        note: "[Add capacity]",
      },
      {
        id: "dumper-16w",
        label: "16-Wheeler",
        image: "/vehicles/dumper/16-wheeler.jpg",
        note: "[Add capacity]",
      },
      {
        id: "dumper-12w",
        label: "12-Wheeler",
        image: "/vehicles/dumper/12-wheeler.jpg",
        note: "[Add capacity]",
      },
      {
        id: "dumper-18w",
        label: "18-Wheeler",
        image: "/vehicles/dumper/18-wheeler.jpg",
        note: "[Add capacity]",
      },
    ],
  },
  {
    id: "jcb-backhoe",
    name: "JCB / Backhoe Loader",
    group: "Earthmoving & Loading",
    shortTag: "Loading & digging",
    description:
      "Combination front-loader and rear-excavator arm for digging, trenching, loading, and general site-prep work.",
    coverImage: "/vehicles/jcb-backhoe/cover.jpg",
    variants: [],
  },
  {
    id: "soil-compactor",
    name: "Soil Compactor",
    group: "Compaction",
    shortTag: "Sub-base compaction",
    description:
      "Compacts loose soil and sub-base layers to build a stable foundation before construction begins.",
    coverImage: "/vehicles/soil-compactor/cover.jpg",
    variants: [],
  },
  {
    id: "mini-tandem-roller",
    name: "Mini Tandem Roller",
    group: "Compaction",
    shortTag: "Tight-access compaction",
    description:
      "Compact dual-drum roller for smaller roads, footpaths, and tight urban sites a full-size roller can't reach.",
    coverImage: "/vehicles/mini-tandem-roller/cover.jpg",
    variants: [],
  },
  {
    id: "poclain-excavator",
    name: "Poclain / Excavator",
    group: "Earthmoving & Loading",
    shortTag: "4 size classes available",
    description:
      "Hydraulic excavators for digging, trenching, demolition, and material handling across multiple size classes.",
    coverImage: "/vehicles/poclain-excavator/cover.jpg",
    variants: [
      {
        id: "poclain-71",
        label: "Model 71",
        image: "/vehicles/poclain-excavator/model-71.jpg",
        note: "[Add capacity]",
      },
      {
        id: "poclain-81",
        label: "Model 81",
        image: "/vehicles/poclain-excavator/model-81.jpg",
        note: "[Add capacity]",
      },
      {
        id: "poclain-140",
        label: "Model 140",
        image: "/vehicles/poclain-excavator/model-140.jpg",
        note: "[Add capacity]",
      },
      {
        id: "poclain-210",
        label: "Model 210",
        image: "/vehicles/poclain-excavator/model-210.jpg",
        note: "[Add capacity]",
      },
    ],
  },
  {
    id: "water-tanker",
    name: "Water Tanker",
    group: "Hauling & Transport",
    shortTag: "On-site water supply",
    description:
      "Transports and distributes water on-site for dust suppression, compaction moisture, curing, and general supply.",
    coverImage: "/vehicles/water-tanker/cover.jpg",
    variants: [],
  },
  {
    id: "paver",
    name: "Paver",
    group: "Paving",
    shortTag: "2 variants available",
    description:
      "Lays and levels asphalt or concrete for road surfacing, in manual or sensor-guided configurations.",
    coverImage: "/vehicles/paver/cover.jpg",
    variants: [
      { id: "paver-manual", label: "Manual", image: "/vehicles/paver/manual.jpg" },
      {
        id: "paver-sensor",
        label: "Sensor-Operated",
        image: "/vehicles/paver/sensor-operated.jpg",
      },
    ],
  },
  {
    id: "transit-mixer",
    name: "Transit Mixer",
    group: "Hauling & Transport",
    shortTag: "Ready-mix delivery",
    description:
      "Keeps ready-mix concrete agitated and workable while transporting it from the batching plant to the pour site.",
    coverImage: "/vehicles/transit-mixer/cover.jpg",
    variants: [],
  },
  {
    id: "road-roller",
    name: "Road Roller",
    group: "Compaction",
    shortTag: "Road-base compaction",
    description:
      "Steel-drum roller for compacting asphalt and road-base layers during road construction.",
    coverImage: "/vehicles/road-roller/cover.jpg",
    variants: [],
  },
  {
    id: "vibratory-roller",
    name: "Vibratory Roller",
    group: "Compaction",
    shortTag: "Deep compaction",
    description:
      "Combines vibration with weight for deeper, more effective compaction of soil, gravel, and asphalt.",
    coverImage: "/vehicles/vibratory-roller/cover.jpg",
    variants: [],
  },
  {
    id: "baby-tandem",
    name: "Baby Tandem Roller",
    group: "Compaction",
    shortTag: "Light compaction",
    description:
      "Compact dual-drum tandem roller ideal for light compaction tasks, tight spaces, and finishing work on small road patches.",
    coverImage: "/vehicles/baby-tandem/cover.jpg",
    variants: [],
  },
  {
    id: "ptr",
    name: "PTR (Pneumatic Tyre Roller)",
    group: "Compaction",
    shortTag: "Tyre compaction",
    description:
      "Pneumatic tyre roller delivers uniform kneading compaction on asphalt and granular layers for smooth, dense surfaces.",
    coverImage: "/vehicles/ptr/cover.jpg",
    variants: [],
  },
  {
    id: "tractor",
    name: "Tractor",
    group: "Utility & Towing",
    shortTag: "Utility & towing",
    description:
      "Versatile farm and construction tractor for towing, grading, and general site utility work across varied terrain.",
    coverImage: "/vehicles/tractor/cover.jpg",
    variants: [],
  },
  {
    id: "motor-grader",
    name: "Motor Grader",
    group: "Earthmoving & Loading",
    shortTag: "Grading & levelling",
    description:
      "Heavy motor grader for fine grading, levelling, and shaping of road sub-base and earthworks to precise tolerances.",
    coverImage: "/vehicles/motor-grader/cover.jpg",
    variants: [],
  },
  {
    id: "road-milling",
    name: "Road Milling Machine",
    group: "Paving",
    shortTag: "Cold planing",
    description:
      "Cold milling machine removes old asphalt surface layers for road rehabilitation and re-paving, with conveyor discharge.",
    coverImage: "/vehicles/road-milling/cover.jpg",
    variants: [],
  },
];

// All unique groups for filter chips
export const vehicleGroups: VehicleGroup[] = [
  "Earthmoving & Loading",
  "Compaction",
  "Hauling & Transport",
  "Paving",
  "Utility & Towing",
];
