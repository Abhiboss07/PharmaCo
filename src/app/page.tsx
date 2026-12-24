"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useCart } from "@/components/layout/CartProvider";
import { HeroSection } from "@/components/hero/HeroSection";
import { CategoryStrip } from "@/components/categories/CategoryStrip";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { TrustSection } from "@/components/services/TrustSection";
import { PrescriptionSection } from "@/components/prescription/PrescriptionSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { HealthEditorialSection } from "@/components/editorial/HealthEditorialSection";
import { StoreInfoSection } from "@/components/layout/StoreInfoSection";
import { DEMO_STORE_CONFIG } from "@/data/demoStore";
import type { CategoryId } from "@/types/pharmacy";

export default function HomePage() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [rxOnly, setRxOnly] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const catalogSearchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!contactOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContactOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [contactOpen]);

  function handleHeroSubmit() {
    const el = document.getElementById("medicines");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSubmitSearch={handleHeroSubmit}
      />

      <Reveal>
        <CategoryStrip
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </Reveal>

      <Reveal>
        <ProductCatalog
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          rxOnly={rxOnly}
          onToggleRxOnly={setRxOnly}
          onAddToCart={addToCart}
          searchInputRef={catalogSearchRef}
        />
      </Reveal>

      <Reveal>
        <TrustSection />
      </Reveal>

      <Reveal>
        <PrescriptionSection />
      </Reveal>

      <Reveal>
        <ServicesSection />
      </Reveal>

      <Reveal>
        <HealthEditorialSection />
      </Reveal>

      <Reveal>
        <StoreInfoSection onOpenContact={() => setContactOpen(true)} />
      </Reveal>

      {/* Contact Placeholder Modal */}
      {contactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="animate-modal-in w-full max-w-md rounded-xl bg-ivory border border-hairline p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="contact-modal-title"
                  className="text-lg font-semibold text-charcoal"
                >
                  Contact Store (Demo Placeholder)
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Configure real phone, WhatsApp, and map URLs per client store.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label="Close contact dialog"
                className="rounded-full p-1.5 text-charcoal hover:bg-stone cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-5 space-y-3 border-y border-hairline py-4 text-sm">
              <div>
                <dt className="text-xs text-muted">Phone Placeholder</dt>
                <dd className="mt-0.5 font-medium text-charcoal tabular-nums">
                  {DEMO_STORE_CONFIG.phonePlaceholder}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Address Placeholder</dt>
                <dd className="mt-0.5 text-charcoal">
                  {DEMO_STORE_CONFIG.addressPlaceholder}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Opening Hours</dt>
                <dd className="mt-0.5 text-charcoal">
                  {DEMO_STORE_CONFIG.openingHours}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs text-muted">
              {DEMO_STORE_CONFIG.disclaimerNote}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
