import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HEALTH_CATEGORIES } from "@/data/demoStore";
import { getCategoryProductCount, routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Health Categories | PharmaCo Public Demo",
  description:
    "Explore pharmacy categories from essential medicines and vitamins to skincare and medical devices.",
};

export default function CategoriesPage() {
  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-hand text-2xl text-forest mb-1">
            Curated store sections
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-charcoal">
                Health &amp; wellness categories
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-muted max-w-2xl">
                Browse every aisle of the PharmaCo demo store. Counts below are
                calculated directly from the current demo product catalogue.
              </p>
            </div>
            <Link
              href={routes.medicines}
              className="editorial-link self-start sm:self-auto text-sm font-semibold text-forest"
            >
              View all medicines →
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Directory Rows */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 divide-y divide-hairline border-t border-b border-hairline">
          {HEALTH_CATEGORIES.map((cat) => {
            const count = getCategoryProductCount(cat.id);
            return (
              <Link
                key={cat.id}
                href={routes.medicinesByCategory(cat.id)}
                className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:bg-ivory/60 transition-colors duration-150 px-2"
              >
                <div className="md:col-span-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-stone">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="md:col-span-6">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h2 className="text-xl font-semibold text-charcoal group-hover:text-forest transition-colors">
                      {cat.name}
                    </h2>
                    <span className="text-sm text-muted">{cat.hindiName}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {cat.subtitle}
                  </p>
                </div>

                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                  <span className="font-mono text-xs rounded-full bg-sage px-3 py-1 text-forest tabular-nums">
                    {count} {count === 1 ? "demo item" : "demo items"}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-forest transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
