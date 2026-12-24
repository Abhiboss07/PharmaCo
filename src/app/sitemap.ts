import type { MetadataRoute } from "next";
import { FEATURED_PRODUCTS } from "@/data/demoStore";
import { routes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://pharmaco-demo.example.invalid";
  const staticRoutes = [
    routes.home,
    routes.medicines,
    routes.categories,
    routes.uploadPrescription,
    routes.about,
    routes.contact,
    routes.privacy,
    routes.terms,
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const productRoutes = FEATURED_PRODUCTS.map((p) => ({
    url: `${baseUrl}${routes.product(p.slug)}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes];
}
