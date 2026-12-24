import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "About PharmaCo | Contemporary Independent Pharmacy Demo",
  description:
    "Learn about the PharmaCo storefront concept built for independent retail pharmacies in Uttar Pradesh.",
};

const DESIGN_PRINCIPLES = [
  {
    title: "Built for local trust",
    body: "Independent pharmacies already have personal relationships with neighbourhood families. PharmaCo extends that clarity online without clutter.",
  },
  {
    title: "Configurable per pharmacy",
    body: "Every store using this template configures its own verified address, opening hours, product stock, and branding—with no invented credentials.",
  },
  {
    title: "Honest demonstration scope",
    body: "This V1.2 site is a public frontend demo. It does not invent pharmacist licences, years of operation, certifications, or customer reviews.",
  },
];

const CARE_STANDARDS = [
  {
    title: "Clear medicine & salt presentation",
    detail:
      "Patients can inspect brand name, generic salt composition, pack size, and indicative MRP in one glance.",
  },
  {
    title: "Bilingual readiness (English & Hindi)",
    detail:
      "Designed for Uttar Pradesh communities where families search and read in both English and Devanagari Hindi.",
  },
  {
    title: "Privacy-first prescription preview",
    detail:
      "Demonstrates client-side file validation before any live store backend is connected.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      {/* Hero Split */}
      <section className="border-b border-hairline py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="font-hand text-2xl text-forest mb-1">
              Care, close to home.
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-charcoal leading-tight">
              A modern digital storefront designed for independent Indian
              pharmacies.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              PharmaCo is a demonstration storefront template created for retail
              pharmacies in Jaunpur and across Uttar Pradesh. It combines calm
              editorial design with practical medicine search, transparent pack
              information, and mobile-first usability.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={routes.medicines}
                className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover transition-colors"
              >
                Explore demo catalogue
              </Link>
              <Link
                href={routes.contact}
                className="rounded-full border border-hairline bg-white px-5 py-2.5 text-sm font-medium text-charcoal hover:border-forest transition-colors"
              >
                View store placeholders
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/trust-pharmacist.jpg"
                alt="Independent pharmacy counter and neatly organized medicine shelves"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Storefront & Neighbourhood Context */}
      <section className="border-b border-hairline bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/hero-pharmacy.jpg"
                alt="Daylight-lit modern independent pharmacy interior with stone counter"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              Designed for real retail counters, not generic marketplaces.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
              Local chemists serve families who value personal guidance, honest
              availability, and fast counter pickup. Instead of forcing small
              pharmacies into cluttered multi-vendor templates, PharmaCo gives
              each independent store a calm, ownable web presence.
            </p>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              All imagery, store credentials, and sample inventory on this demo
              are illustrative placeholders. When customized for a client
              pharmacy, every detail is replaced with the store&apos;s verified
              information.
            </p>
          </div>
        </div>
      </section>

      {/* How PharmaCo Works */}
      <section className="border-b border-hairline bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal pb-6 border-b border-hairline">
            How the PharmaCo template works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            {DESIGN_PRINCIPLES.map((item) => (
              <div key={item.title} className="border-t-2 border-forest pt-4">
                <h3 className="text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Everyday Care Standards + Studio Photography */}
      <section className="bg-sage/45 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              Everyday care standards in the demo
            </h2>
            <div className="mt-6 divide-y divide-charcoal/15 border-t border-b border-charcoal/15">
              {CARE_STANDARDS.map((std) => (
                <div key={std.title} className="py-4">
                  <h3 className="text-base font-semibold text-charcoal">
                    {std.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted leading-relaxed">
                    {std.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/health-essentials.jpg"
                alt="Everyday health essentials on warm ivory linen"
                fill
                sizes="(max-width: 1024px) 100vw, 24vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/editorial-wellness.jpg"
                alt="Morning wellness and hydration essentials"
                fill
                sizes="(max-width: 1024px) 100vw, 24vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
