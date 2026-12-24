"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileUp, Search } from "lucide-react";
import { routes } from "@/lib/routes";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSubmitSearch: () => void;
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  onSubmitSearch,
}: HeroSectionProps) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmitSearch();
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline bg-forest"
    >
      {/* Background Architectural Pharmacy Photography */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-end lg:items-center">
        <Image
          src="/images/hero-pharmacy.jpg"
          alt="Contemporary independent pharmacy interior with natural daylight, timber shelving, and a pharmacist at the stone counter"
          fill
          priority
          sizes="100vw"
          className="animate-hero-image object-cover object-center"
        />

        {/* Controlled directional scrim for >= 7:1 text contrast while keeping the pharmacist & shelves clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#102E24]/92 via-[#102E24]/70 to-[#102E24]/15 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102E24]/85 via-transparent to-transparent lg:hidden"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="animate-hero-1 font-hand text-2xl sm:text-3xl text-amber-soft mb-2 tracking-wide">
              Care, close to home.
            </p>

            <h1 className="animate-hero-2 text-3xl sm:text-5xl font-semibold tracking-tight text-ivory leading-[1.12] text-balance">
              Your neighbourhood pharmacy, made more convenient.
            </h1>

            <p className="animate-hero-3 mt-4 text-base sm:text-lg text-ivory/90 leading-relaxed max-w-lg">
              Discover medicines and everyday health essentials from a pharmacy
              experience built around care, clear product information, and
              everyday convenience.
            </p>

            {/* Integrated Prominent Medicine Search */}
            <form
              onSubmit={handleSubmit}
              role="search"
              aria-label="Search medicines and health essentials"
              className="animate-hero-4 mt-7 flex flex-col sm:flex-row gap-2.5"
            >
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted"
                  aria-hidden="true"
                />
                <label htmlFor="hero-medicine-search" className="sr-only">
                  Search medicines, salt, or brand
                </label>
                <input
                  id="hero-medicine-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search Paracetamol, Vitamin D3, ORS..."
                  className="w-full rounded-lg bg-white pl-10 pr-4 py-3 text-sm sm:text-base text-charcoal placeholder:text-muted shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-soft"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-soft px-5 py-3 text-sm sm:text-base font-semibold text-charcoal hover:bg-[#c88d3b] active:scale-[0.985] transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Search medicines</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Secondary Prescription Action */}
            <div className="animate-hero-4 mt-5 flex flex-wrap items-center gap-4 text-sm text-ivory/90">
              <Link
                href={routes.uploadPrescription}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/35 bg-white/10 px-4 py-2 font-medium text-ivory hover:bg-white/20 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FileUp className="h-4 w-4 text-amber-soft" aria-hidden="true" />
                <span>Upload prescription (Demo)</span>
              </Link>
              <span className="text-xs text-ivory/75">
                Jaunpur Demo Storefront · No real orders processed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
