import { FEATURED_PRODUCTS, HEALTH_CATEGORIES } from "@/data/demoStore";
import type { CategoryId, PharmacyProduct } from "@/types/pharmacy";

export const routes = {
  home: "/",
  medicines: "/medicines",
  categories: "/categories",
  product: (slug: string) => `/products/${slug}`,
  uploadPrescription: "/upload-prescription",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  medicinesByCategory: (category: Exclude<CategoryId, "all">) =>
    `/medicines?category=${encodeURIComponent(category)}`,
  medicinesSearch: (query: string) =>
    `/medicines?q=${encodeURIComponent(query)}`,
} as const;

export function getProductBySlug(slug: string): PharmacyProduct | undefined {
  return FEATURED_PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryById(id: string) {
  return HEALTH_CATEGORIES.find((c) => c.id === id);
}

export function getCategoryProductCount(
  categoryId: Exclude<CategoryId, "all">
): number {
  return FEATURED_PRODUCTS.filter((p) => p.category === categoryId).length;
}
