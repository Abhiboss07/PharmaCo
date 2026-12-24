"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Plus, Search, X } from "lucide-react";
import { FEATURED_PRODUCTS, HEALTH_CATEGORIES } from "@/data/demoStore";
import { routes } from "@/lib/routes";
import type { CategoryId, PharmacyProduct } from "@/types/pharmacy";

interface ProductCatalogProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  rxOnly: boolean;
  onToggleRxOnly: (val: boolean) => void;
  onAddToCart: (product: PharmacyProduct) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

const AVAILABILITY_META = {
  in_stock: {
    label: "In stock",
    className: "bg-sage text-forest",
  },
  low_stock: {
    label: "Limited stock",
    className: "bg-[#FEF3C7] text-amber-text",
  },
  out_of_stock: {
    label: "Out of stock",
    className: "bg-[#FEE2E2] text-[#991B1B]",
  },
} as const;

export function ProductCatalog({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  rxOnly,
  onToggleRxOnly,
  onAddToCart,
  searchInputRef,
}: ProductCatalogProps) {
  const [addedId, setAddedId] = useState<string | null>(null);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  function handleQuickAdd(product: PharmacyProduct) {
    onAddToCart(product);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  }

  const filtered = FEATURED_PRODUCTS.filter((item) => {
    if (selectedCategory !== "all" && item.category !== selectedCategory) {
      return false;
    }
    if (rxOnly && !item.prescriptionRequired) {
      return false;
    }
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.brand.toLowerCase().includes(normalizedQuery) ||
      item.genericComposition.toLowerCase().includes(normalizedQuery)
    );
  });

  function clearFilters() {
    onSearchChange("");
    onSelectCategory("all");
    onToggleRxOnly(false);
  }

  return (
    <section id="medicines" className="border-b border-hairline bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              Featured medicines &amp; essentials
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl">
              Illustrative demo catalog showing pack sizes, indicative MRP,
              prescription badges, and honest availability states.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search" className="sr-only">
                Filter medicines by name, brand, or salt
              </label>
              <input
                ref={searchInputRef}
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter by medicine, brand, salt..."
                className="w-full rounded-lg border border-hairline bg-ivory pl-9 pr-3 py-2 text-sm text-charcoal placeholder:text-muted focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
              />
            </div>

            <label className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-ivory px-3.5 py-2 text-sm text-charcoal cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rxOnly}
                onChange={(e) => onToggleRxOnly(e.target.checked)}
                className="h-4 w-4 accent-forest rounded"
              />
              <span>Rx items only</span>
            </label>
          </div>
        </div>

        {/* Category Filter Pills (manual swipe/scroll without visible scrollbar) */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="no-scrollbar mt-6 flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => onSelectCategory("all")}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
              selectedCategory === "all"
                ? "bg-forest text-ivory"
                : "bg-ivory text-charcoal hover:bg-stone"
            }`}
          >
            All ({FEATURED_PRODUCTS.length})
          </button>
          {HEALTH_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                  active
                    ? "bg-forest text-ivory"
                    : "bg-ivory text-charcoal hover:bg-stone"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-hairline bg-ivory px-6 py-12 text-center">
            <p className="text-base font-medium text-charcoal">
              No demo items match your current search or filter.
            </p>
            <p className="mt-1 text-sm text-muted">
              Try searching for Paracetamol, Vitamin D3, ORS, or reset filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-sm font-medium text-ivory hover:bg-forest-hover cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </div>
        ) : (
          /* Mobile: Horizontal swipeable grid; Tablet/Desktop: 2-col / 3-col grid */
          <div className="no-scrollbar mt-8 flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 md:gap-y-10 md:overflow-visible md:pb-0">
            {filtered.map((product) => {
              const status = AVAILABILITY_META[product.availability];
              const isOut = product.availability === "out_of_stock";

              return (
                <article
                  key={product.id}
                  className="group w-[275px] sm:w-[300px] shrink-0 snap-start md:w-auto md:shrink flex flex-col justify-between border-b border-hairline pb-6 transition-colors duration-200 hover:border-forest/40"
                >
                  <div>
                    <Link
                      href={routes.product(product.slug)}
                      className="block relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status.className}`}
                        >
                          {status.label}
                        </span>
                        {product.prescriptionRequired && (
                          <span className="rounded-full bg-charcoal px-2.5 py-0.5 text-xs font-mono font-medium text-ivory">
                            Rx Required
                          </span>
                        )}
                      </div>
                    </Link>

                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-muted">
                          {product.brand} · {product.packSize}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold text-charcoal leading-snug">
                          <Link
                            href={routes.product(product.slug)}
                            className="hover:text-forest transition-colors"
                          >
                            {product.name}
                          </Link>
                        </h3>
                      </div>
                      <p className="text-lg font-semibold text-forest tabular-nums shrink-0">
                        ₹{product.priceInr}
                      </p>
                    </div>

                    <p className="mt-1.5 text-xs font-mono text-muted">
                      {product.genericComposition}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                    <Link
                      href={routes.product(product.slug)}
                      className="editorial-link text-sm font-medium text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest rounded-sm"
                    >
                      View details
                    </Link>

                    <button
                      type="button"
                      disabled={isOut}
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                        isOut
                          ? "bg-stone text-muted cursor-not-allowed"
                          : addedId === product.id
                          ? "bg-forest border border-forest text-ivory"
                          : "bg-ivory border border-hairline text-charcoal hover:border-forest hover:bg-sage/40 active:scale-[0.98] cursor-pointer"
                      }`}
                    >
                      {addedId === product.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isOut ? "Unavailable" : "Add to demo list"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
