"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, FileUp, ShieldCheck } from "lucide-react";
import { useCart } from "@/components/layout/CartProvider";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { HEALTH_CATEGORIES } from "@/data/demoStore";
import { routes } from "@/lib/routes";
import type { CategoryId } from "@/types/pharmacy";

function isValidCategory(value: string | null): value is CategoryId {
  if (!value) return false;
  if (value === "all") return true;
  return HEALTH_CATEGORIES.some((c) => c.id === value);
}

export function MedicinesPageClient() {
  const searchParams = useSearchParams();
  const { addToCart } = useCart();
  const initialCat = searchParams.get("category");
  const initialQ = searchParams.get("q") ?? "";

  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(
    isValidCategory(initialCat) ? initialCat : "all"
  );
  const [rxOnly, setRxOnly] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    const paramQ = searchParams.get("q");
    if (isValidCategory(paramCat)) {
      requestAnimationFrame(() => setSelectedCategory(paramCat));
    }
    if (paramQ !== null) {
      requestAnimationFrame(() => setSearchQuery(paramQ));
    }
  }, [searchParams]);

  return (
    <div className="bg-ivory">
      {/* Compact Background-Image Hero (Browse & filter) */}
      <section className="relative overflow-hidden border-b border-hairline bg-forest py-10 sm:py-14">
        <Image
          src="/images/hero-pharmacy.jpg"
          alt="Modern pharmacy shelves and counter in warm daylight"
          fill
          priority
          sizes="100vw"
          className="animate-hero-image object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#102E24]/92 via-[#102E24]/75 to-[#102E24]/30"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-hand text-2xl text-amber-soft mb-1">
              Browse &amp; filter
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ivory">
              Medicines &amp; health essentials catalogue
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-ivory/90 max-w-2xl">
              Search the full demo catalogue by brand, generic composition, or
              health category. Availability and pricing are illustrative demo
              entries.
            </p>
          </div>
        </div>
      </section>

      {/* Full Searchable Catalogue (Featured Medicines & Essentials) */}
      <ProductCatalog
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        rxOnly={rxOnly}
        onToggleRxOnly={setRxOnly}
        onAddToCart={addToCart}
        searchInputRef={searchInputRef}
      />

      {/* Supporting Section 1: Prescription Assistance Callout */}
      <section className="border-b border-hairline bg-sage/45 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/trust-pharmacist.jpg"
                alt="Pharmacist reviewing a prescription at the counter"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-hand text-2xl text-forest mb-1">
              Have a doctor&apos;s prescription?
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              Preview our prescription validation workflow
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted max-w-xl leading-relaxed">
              Items marked <span className="font-mono text-xs bg-charcoal text-ivory px-2 py-0.5 rounded-full">Rx Required</span> require a valid prescription at a licensed counter. Try our frontend-only file check tool—nothing is uploaded to a server.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={routes.uploadPrescription}
                className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover transition-colors"
              >
                <FileUp className="h-4 w-4 text-amber-soft" aria-hidden="true" />
                <span>Upload prescription (Demo)</span>
              </Link>
              <Link
                href={routes.categories}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-5 py-2.5 text-sm font-medium text-charcoal hover:border-forest transition-colors"
              >
                <span>Explore all categories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Supporting Section 2: Catalogue & Demo Transparency Notes */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-hairline pt-8">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Indicative Demo Pricing</span>
              </div>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                All ₹ MRP figures and pack sizes shown here are illustrative demo entries for template preview purposes.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-charcoal">
                Clear Salt &amp; Brand Separation
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Every listing displays generic composition alongside brand name and dosage form so families can compare clearly.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-charcoal">
                Need Store Directions or Hours?
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Visit our{" "}
                <Link href={routes.contact} className="text-forest font-medium hover:underline">
                  Store Contact page
                </Link>{" "}
                to preview configurable Jaunpur address, phone, and timing placeholders.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
