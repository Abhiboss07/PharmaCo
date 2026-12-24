export type CategoryId =
  | "all"
  | "medicines"
  | "vitamins"
  | "personal-care"
  | "baby-care"
  | "medical-devices"
  | "wellness"
  | "skincare";

export interface CategoryItem {
  id: Exclude<CategoryId, "all">;
  name: string;
  hindiName: string;
  subtitle: string;
  image: string;
}

export type AvailabilityStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface PharmacyProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  genericComposition: string;
  category: Exclude<CategoryId, "all">;
  packSize: string;
  priceInr: number;
  availability: AvailabilityStatus;
  prescriptionRequired: boolean;
  dosageForm: string;
  storageNote: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface PharmacyService {
  id: string;
  title: string;
  description: string;
  statusLabel: "Demo Configured" | "Illustrative Example";
  isAvailableInDemo: boolean;
  detailNote: string;
}

export interface HealthArticle {
  id: string;
  title: string;
  topic: string;
  readTime: string;
  summary: string;
  body: string[];
  image: string;
}

export interface DemoStoreConfig {
  brandName: string;
  demoTag: string;
  cityLabel: string;
  addressPlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  openingHours: string;
  mapLinkLabel: string;
  disclaimerNote: string;
}
