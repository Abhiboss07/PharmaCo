"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { HEALTH_CATEGORIES } from "@/data/demoStore";
import type { CategoryId } from "@/types/pharmacy";

interface CategoryStripProps {
  selectedCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

export function CategoryStrip({
  selectedCategory,
  onSelectCategory,
}: CategoryStripProps) {
  const featured = HEALTH_CATEGORIES.slice(0, 2);
  const rest = HEALTH_CATEGORIES.slice(2);

  function handlePick(id: CategoryId) {
    onSelectCategory(id);
    const el = document.getElementById("medicines");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section id="categories" className="border-b border-hairline bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-hairline">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              Browse health categories
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted max-w-xl">
              Organized around everyday household needs—from essential medicines
              and micronutrients to home diagnostic devices.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handlePick("all")}
            className="self-start sm:self-auto text-sm font-semibold text-forest hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest rounded-sm"
          >
            View full catalog →
          </button>
        </div>

        {/* Asymmetric Editorial Composition: 2 Photographic Anchors + 5 Hairline Directory Rows */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 2 Primary Photographic Categories */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featured.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handlePick(cat.id)}
                  className={`group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest rounded-lg transition-colors ${
                    active ? "ring-2 ring-forest ring-offset-2 ring-offset-ivory" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-stone">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                      className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3.5 flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-charcoal group-hover:text-forest transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-muted mt-0.5">{cat.hindiName}</p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted group-hover:text-forest shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-sm text-muted leading-snug">
                    {cat.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Hairline-Separated Editorial Index for Remaining 5 Categories */}
          <div className="lg:col-span-5 border-t border-hairline">
            {rest.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handlePick(cat.id)}
                  className={`w-full flex items-center justify-between gap-4 py-4 px-2 border-b border-hairline text-left transition-colors duration-150 cursor-pointer hover:bg-stone/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest ${
                    active ? "bg-sage/60" : ""
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-stone">
                      <Image
                        src={cat.image}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-charcoal truncate">
                          {cat.name}
                        </span>
                        <span className="text-xs text-muted shrink-0">
                          {cat.hindiName}
                        </span>
                      </div>
                      <p className="text-xs text-muted truncate mt-0.5">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-forest shrink-0"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
