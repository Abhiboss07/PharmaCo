import type {
  CategoryItem,
  DemoStoreConfig,
  HealthArticle,
  PharmacyProduct,
  PharmacyService,
} from "@/types/pharmacy";

export const DEMO_STORE_CONFIG: DemoStoreConfig = {
  brandName: "PharmaCo",
  demoTag: "Public Demo Storefront",
  cityLabel: "Jaunpur, UP (Demo)",
  addressPlaceholder:
    "[Demo Placeholder] Shop No. 12, Sample Market Road, Jaunpur, Uttar Pradesh 222001",
  phonePlaceholder: "[Demo Placeholder] +91 00000 00000",
  emailPlaceholder: "demo-pharmacy@example.invalid",
  openingHours: "Mon – Sat: 8:30 AM – 9:30 PM | Sun: 10:00 AM – 2:00 PM (Demo Hours)",
  mapLinkLabel: "Directions placeholder (Configure client map URL)",
  disclaimerNote:
    "Demonstration storefront only. Store address, phone, stock, and services shown here are illustrative placeholders and do not represent a live licensed pharmacy.",
};

export const HEALTH_CATEGORIES: CategoryItem[] = [
  {
    id: "medicines",
    name: "Medicines",
    hindiName: "दवाइयाँ",
    subtitle: "Fever, pain relief, everyday & Rx essentials",
    image: "/images/trust-pharmacist.jpg",
  },
  {
    id: "vitamins",
    name: "Vitamins & Supplements",
    hindiName: "विटामिन और सप्लीमेंट",
    subtitle: "Daily micronutrients, D3, B12 & mineral support",
    image: "/images/health-essentials.jpg",
  },
  {
    id: "personal-care",
    name: "Personal Care",
    hindiName: "पर्सनल केयर",
    subtitle: "Oral hygiene, gentle cleansers & daily care",
    image: "/images/editorial-wellness.jpg",
  },
  {
    id: "baby-care",
    name: "Baby Care",
    hindiName: "शिशु देखभाल",
    subtitle: "Mild lotions, ORS & infant care basics",
    image: "/images/health-essentials.jpg",
  },
  {
    id: "medical-devices",
    name: "Medical Devices",
    hindiName: "मेडिकल उपकरण",
    subtitle: "Digital thermometers, BP monitors & oximeters",
    image: "/images/health-essentials.jpg",
  },
  {
    id: "wellness",
    name: "Health & Wellness",
    hindiName: "स्वास्थ्य और वेलनेस",
    subtitle: "Electrolytes, digestive care & seasonal immunity",
    image: "/images/editorial-wellness.jpg",
  },
  {
    id: "skincare",
    name: "Skincare",
    hindiName: "त्वचा की देखभाल",
    subtitle: "Barrier creams, sunscreens & sensitive skin care",
    image: "/images/health-essentials.jpg",
  },
];

export const FEATURED_PRODUCTS: PharmacyProduct[] = [
  {
    id: "prod-paracetamol-650",
    slug: "paracetamol-tablets-ip-650-mg",
    name: "Paracetamol Tablets IP 650 mg",
    brand: "DemoCare Generic",
    genericComposition: "Paracetamol IP 650 mg",
    category: "medicines",
    packSize: "Strip of 15 tablets",
    priceInr: 32,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Oral Tablet",
    storageNote: "Store below 30°C in a dry place.",
    summary:
      "Illustrative fever and mild-to-moderate pain relief formulation listed for demo search and stock display.",
    image: "/images/products/paracetamol-650-blister.jpg",
    imageAlt:
      "Illustrative studio photograph of neutral silver-foil tablet blister strips beside an unbranded white carton",
  },
  {
    id: "prod-azithromycin-500",
    slug: "azithromycin-tablets-ip-500-mg",
    name: "Azithromycin Tablets IP 500 mg",
    brand: "SampleRx Labs",
    genericComposition: "Azithromycin Dihydrate eq. to 500 mg",
    category: "medicines",
    packSize: "Strip of 5 tablets",
    priceInr: 118,
    availability: "in_stock",
    prescriptionRequired: true,
    dosageForm: "Film-Coated Tablet",
    storageNote: "Schedule H demo item — valid prescription required.",
    summary:
      "Demonstrates prescription-required (Rx) badge behaviour, pack details, and pharmacist verification messaging.",
    image: "/images/products/azithromycin-500-strip.jpg",
    imageAlt:
      "Illustrative studio photograph of a 5-tablet silver blister strip beside an unbranded cream carton",
  },
  {
    id: "prod-vitd3-60k",
    slug: "cholecalciferol-softgel-60000-iu",
    name: "Cholecalciferol Softgel 60,000 IU",
    brand: "SunVital Demo",
    genericComposition: "Vitamin D3 60,000 IU",
    category: "vitamins",
    packSize: "Box of 4 softgels",
    priceInr: 145,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Soft Gelatin Capsule",
    storageNote: "Keep away from direct sunlight.",
    summary:
      "Weekly vitamin D3 supplement entry illustrating clear pack size and transparent MRP presentation.",
    image: "/images/products/vitd3-softgel-60k.jpg",
    imageAlt:
      "Illustrative studio photograph of golden-amber softgel capsules in a clear 4-count blister next to an amber jar",
  },
  {
    id: "prod-ors-electrolyte",
    slug: "who-formula-oral-rehydration-salts",
    name: "WHO-Formula Oral Rehydration Salts",
    brand: "HydraAid Demo",
    genericComposition: "Sodium Chloride, Potassium Chloride, Citrate, Dextrose",
    category: "wellness",
    packSize: "21.8 g Sachet (Pack of 5)",
    priceInr: 105,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Oral Powder",
    storageNote: "Consume reconstituted solution within 24 hours.",
    summary:
      "Essential hydration sachet for summer heat and recovery, showing bilingual-ready clarity.",
    image: "/images/products/ors-sachets.jpg",
    imageAlt:
      "Illustrative studio photograph of two plain white-and-sage oral rehydration powder sachets beside a glass of water",
  },
  {
    id: "prod-digital-thermometer",
    slug: "flexible-tip-digital-thermometer",
    name: "Flexible-Tip Digital Thermometer",
    brand: "MedCheck Demo",
    genericComposition: "Clinical Digital Sensor (Mercury-Free)",
    category: "medical-devices",
    packSize: "1 Unit with Storage Case",
    priceInr: 240,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Diagnostic Device",
    storageNote: "Clean probe before and after each use.",
    summary:
      "Home fever-monitoring device with memory recall and beep alert.",
    image: "/images/products/digital-thermometer.jpg",
    imageAlt:
      "Illustrative studio photograph of a white-and-slate flexible-tip digital thermometer beside its clear storage case",
  },
  {
    id: "prod-bp-monitor",
    slug: "automatic-upper-arm-bp-monitor",
    name: "Automatic Upper-Arm BP Monitor",
    brand: "PulseCare Demo",
    genericComposition: "Oscillometric Blood Pressure Monitor",
    category: "medical-devices",
    packSize: "1 Monitor + Standard Cuff (22–32 cm)",
    priceInr: 1690,
    availability: "low_stock",
    prescriptionRequired: false,
    dosageForm: "Diagnostic Device",
    storageNote: "Includes AA batteries & storage pouch.",
    summary:
      "Demonstrates low-stock status indicator and high-value device detail layout.",
    image: "/images/products/upper-arm-bp-monitor.jpg",
    imageAlt:
      "Illustrative studio photograph of a white automatic upper-arm blood pressure monitor with coiled grey cuff",
  },
  {
    id: "prod-ceramide-moisturizer",
    slug: "fragrance-free-barrier-repair-lotion",
    name: "Fragrance-Free Barrier Repair Lotion",
    brand: "DermaCalm Demo",
    genericComposition: "Ceramide Complex + Colloidal Oat + Glycerin",
    category: "skincare",
    packSize: "200 ml Pump Bottle",
    priceInr: 395,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Topical Lotion",
    storageNote: "For external use only.",
    summary:
      "Gentle daily barrier moisturizer suited for dry and sensitive skin.",
    image: "/images/products/barrier-repair-lotion.jpg",
    imageAlt:
      "Illustrative studio photograph of an unbranded 200 ml cream skincare lotion pump bottle on warm ivory linen",
  },
  {
    id: "prod-baby-wash",
    slug: "tear-free-mild-baby-cleansing-wash",
    name: "Tear-Free Mild Baby Cleansing Wash",
    brand: "LittleCare Demo",
    genericComposition: "pH 5.5 Soap-Free Botanical Cleanser",
    category: "baby-care",
    packSize: "200 ml Bottle",
    priceInr: 265,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Liquid Cleanser",
    storageNote: "Store at room temperature.",
    summary:
      "Mild infant bath cleanser showcasing clean Baby Care category discovery.",
    image: "/images/products/baby-cleansing-wash.jpg",
    imageAlt:
      "Illustrative studio photograph of a 200 ml rounded ivory baby cleansing wash bottle with folded cotton muslin cloth",
  },
  {
    id: "prod-antiseptic-wash",
    slug: "chlorhexidine-mouthwash-0-2",
    name: "Chlorhexidine Mouthwash 0.2% w/v",
    brand: "OralGuard Demo",
    genericComposition: "Chlorhexidine Gluconate 0.2% w/v",
    category: "personal-care",
    packSize: "150 ml Bottle",
    priceInr: 112,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Oral Rinse",
    storageNote: "Do not swallow; rinse as directed.",
    summary:
      "Antiseptic oral rinse listed under Personal Care for everyday dental hygiene.",
    image: "/images/products/chlorhexidine-mouthwash.jpg",
    imageAlt:
      "Illustrative studio photograph of an unbranded 150 ml amber oral rinse bottle with clear measuring cap",
  },
  {
    id: "prod-metformin-500",
    slug: "metformin-hydrochloride-sr-500-mg",
    name: "Metformin Hydrochloride SR 500 mg",
    brand: "GlucoCare Demo",
    genericComposition: "Metformin Hydrochloride Sustained Release 500 mg",
    category: "medicines",
    packSize: "Strip of 15 tablets",
    priceInr: 48,
    availability: "out_of_stock",
    prescriptionRequired: true,
    dosageForm: "Sustained Release Tablet",
    storageNote: "Schedule H demo item — valid prescription required.",
    summary:
      "Included intentionally to demonstrate honest Out-of-Stock state handling in the storefront.",
    image: "/images/products/metformin-sr-500.jpg",
    imageAlt:
      "Illustrative studio photograph of a neutral silver-foil blister strip of white oblong tablets",
  },
  {
    id: "prod-bcomplex-zinc",
    slug: "vitamin-b-complex-with-zinc-capsules",
    name: "Vitamin B-Complex with Zinc Capsules",
    brand: "NutriBase Demo",
    genericComposition: "B1, B2, B6, B12, Niacinamide & Zinc Sulphate",
    category: "vitamins",
    packSize: "Strip of 15 capsules",
    priceInr: 68,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Hard Gelatin Capsule",
    storageNote: "Store in a cool, dry place.",
    summary:
      "Daily B-complex and zinc supplement listed to illustrate balanced 3-column catalog rows.",
    image: "/images/products/bcomplex-zinc-capsules.jpg",
    imageAlt:
      "Illustrative studio photograph of a clear blister strip of vitamin capsules beside an unbranded amber bottle",
  },
  {
    id: "prod-sunscreen-spf50",
    slug: "matte-broad-spectrum-sunscreen-spf-50",
    name: "Matte Broad-Spectrum Sunscreen SPF 50",
    brand: "DermaCalm Demo",
    genericComposition: "Broad-Spectrum UVA/UVB Gel Cream SPF 50 PA+++",
    category: "skincare",
    packSize: "50 g Tube",
    priceInr: 445,
    availability: "in_stock",
    prescriptionRequired: false,
    dosageForm: "Topical Gel",
    storageNote: "For external use only.",
    summary:
      "Non-greasy daily sun protection cream under Skincare.",
    image: "/images/products/sunscreen-spf50-tube.jpg",
    imageAlt:
      "Illustrative studio photograph of an unbranded matte cream 50 g sunscreen squeeze tube on warm stone",
  },
];

export const PHARMACY_SERVICES: PharmacyService[] = [
  {
    id: "srv-prescription",
    title: "Prescription Assistance (Frontend Demo)",
    description:
      "Preview how customers select and validate a prescription file before visiting the counter. No files are uploaded to a server in V1.",
    statusLabel: "Demo Configured",
    isAvailableInDemo: true,
    detailNote: "Accepts JPG, PNG, PDF up to 5 MB locally in browser.",
  },
  {
    id: "srv-pickup",
    title: "Store Counter Pickup",
    description:
      "Illustrative example of counter-pickup readiness where a local pharmacy can confirm stock availability before the customer travels.",
    statusLabel: "Illustrative Example",
    isAvailableInDemo: false,
    detailNote: "Activated per client store configuration.",
  },
  {
    id: "srv-delivery",
    title: "Neighbourhood Delivery",
    description:
      "Illustrative example of local delivery radius support for elderly patients and families within a pharmacy's service area.",
    statusLabel: "Illustrative Example",
    isAvailableInDemo: false,
    detailNote: "Delivery is not active in this V1 demo.",
  },
  {
    id: "srv-support",
    title: "Counter & Phone Guidance",
    description:
      "Configurable store contact block so patients can verify opening hours, pack availability, and store directions.",
    statusLabel: "Demo Configured",
    isAvailableInDemo: true,
    detailNote: "Uses placeholder contact details in V1.",
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: "art-reading-labels",
    title: "How to Check Expiry Dates, Batch Numbers & Storage Labels at Home",
    topic: "Medicine Safety",
    readTime: "3 min read",
    summary:
      "A practical checklist for inspecting blister strips, syrups, and eye drops before use—and why cool, dry storage matters in UP summers.",
    body: [
      "Before taking any medicine from a home cabinet, check the printed expiry month and year alongside the batch number on the blister foil or carton.",
      "High summer humidity and heat can degrade capsules and syrups faster than expected. Keep medicines away from kitchen stoves, windowsills, and damp bathrooms unless refrigeration is explicitly printed on the label.",
      "This information is for general awareness only. Always consult a qualified doctor or registered pharmacist for personal medical guidance.",
    ],
    image: "/images/trust-pharmacist.jpg",
  },
  {
    id: "art-hydration-ors",
    title: "Understanding Oral Rehydration Salts (ORS) During Peak Summer Heat",
    topic: "Seasonal Wellness",
    readTime: "2 min read",
    summary:
      "Why standard WHO-formula ORS proportions matter for hydration, and why clean drinking water and exact dilution should always be followed.",
    body: [
      "Oral Rehydration Salts work because of a precise balance of glucose and electrolytes. Adding too little or too much water changes that balance.",
      "Always dissolve the entire sachet in the exact volume of clean drinking water printed on the packet, and discard unused solution after 24 hours.",
      "Seek prompt medical care if dehydration symptoms persist, especially in young children or elderly family members.",
    ],
    image: "/images/editorial-wellness.jpg",
  },
  {
    id: "art-prescription-checklist",
    title: "What Makes a Prescription Photo Clear and Easy to Read",
    topic: "Store Convenience",
    readTime: "2 min read",
    summary:
      "Simple tips—good daylight, flat paper, and full-page framing—so your neighbourhood pharmacist can read medicine names accurately.",
    body: [
      "Place the prescription flat on a well-lit table near a window and avoid harsh overhead shadows that obscure handwriting.",
      "Make sure the doctor's letterhead, date, medicine strength, and duration are all visible inside the frame.",
      "In this V1 public demo, prescription upload validation runs strictly in your browser to demonstrate the user experience.",
    ],
    image: "/images/health-essentials.jpg",
  },
];
