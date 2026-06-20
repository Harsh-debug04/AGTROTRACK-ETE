export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi' },
  { value: 'bn', label: 'Bengali' },
  { value: 'te', label: 'Telugu' },
  { value: 'mr', label: 'Marathi' },
  { value: 'ta', label: 'Tamil' },
  { value: 'gu', label: 'Gujarati' },
  { value: 'kn', label: 'Kannada' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
];

export const CROP_DATA = {
  Paddy: {
    stages: [
      "Nursery growth stage",
      "Pre-transplanting stage",
      "Transplanting stage",
      "Establishment stage",
      "Tilling stage",
      "Panicle initiation stage",
      "Flowering stage",
      "Milling stage",
      "Harvest stage",
      "Post harvest stage",
    ],
  },
  Maize: {
    stages: [
      "Pre-sowing",
      "Sowing",
      "Germination",
      "Vegetative",
      "Tasseling",
      "Silking",
      "Maturity",
      "Harvesting",
    ],
  },
  Rice: {
    stages: [
      "Nursery",
      "Transplanting",
      "Tillering",
      "Panicle Initiation",
      "Flowering",
      "Milking",
      "Maturity",
      "Harvesting",
    ],
  },
  Wheat: {
    stages: [
      "Sowing",
      "Germination",
      "Tillering",
      "Jointing",
      "Booting",
      "Heading",
      "Flowering",
      "Maturity",
      "Harvesting",
    ],
  },
  Soybean: {
    stages: [
      "Sowing",
      "Germination",
      "Vegetative",
      "Flowering",
      "Pod Development",
      "Maturity",
      "Harvesting",
    ],
  },
  Cotton: {
    stages: [
      "Sowing",
      "Seedling",
      "Vegetative",
      "Squaring",
      "Flowering",
      "Boll Development",
      "Boll Opening",
      "Harvesting",
    ],
  },
  Sugarcane: {
    stages: [
      "Planting",
      "Germination",
      "Tillering",
      "Grand Growth",
      "Maturity",
      "Harvesting",
    ],
  },
  Potato: {
    stages: [
      "Planting",
      "Sprouting",
      "Vegetative Growth",
      "Tuber Initiation",
      "Tuber Bulking",
      "Maturity",
      "Harvesting",
    ],
  },
  Tomato: {
    stages: [
      "Nursery",
      "Transplanting",
      "Vegetative",
      "Flowering",
      "Fruiting",
      "Harvesting",
    ],
  },
  Onion: {
    stages: [
      "Nursery",
      "Transplanting",
      "Vegetative",
      "Bulb Formation",
      "Maturity",
      "Harvesting",
    ],
  },
};

export const CROP_NAMES = Object.keys(CROP_DATA);

export const SEED_TYPES = ["Hybrid", "Open-Pollinated", "Heirloom", "GMO"];

export const LAND_TYPES = ["Upland", "Midland", "Lowland"];

export const CROP_STAGES = [
  "Pre-sowing",
  "Sowing",
  "Nursery growth stage",
  "Pre-transplanting stage",
  "Transplanting stage",
  "Establishment stage",
  "Vegetative stage",
  "Tilling stage",
  "Panicle initiation stage",
  "Flowering stage",
  "Milling stage",
  "Harvest stage",
  "Post harvest stage",
  "Germination",
  "Vegetative",
  "Flowering",
  "Fruiting",
  "Maturity",
  "Harvesting",
  "Post-harvest",
  "Tasseling",
  "Silking",
  "Nursery",
  "Tillering",
  "Milking",
  "Jointing",
  "Booting",
  "Heading",
  "Pod Development",
  "Seedling",
  "Squaring",
  "Boll Development",
  "Boll Opening",
  "Planting",
  "Grand Growth",
  "Sprouting",
  "Tuber Initiation",
  "Tuber Bulking",
  "Bulb Formation"
];
