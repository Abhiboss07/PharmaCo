import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactEnquiryForm } from "@/components/layout/ContactEnquiryForm";
import { DEMO_STORE_CONFIG } from "@/data/demoStore";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact & Store Info (Demo) | PharmaCo Public Demo",
  description:
    "Configurable demo store address, hours, enquiry preview, and contact placeholders for PharmaCo.",
};

const SUPPORT_HIGHLIGHTS = [
  {
    title: "Clear pack & stock guidance",
    body: "Ask about pack sizes, generic compositions, or OTC essentials before visiting the counter.",
  },
  {
    title: "Fast counter coordination",
    body: "Configurable phone and WhatsApp touchpoints help families confirm store hours quickly.",
  },
  {
    title: "Walk-in & pickup ready",
    body: "Designed around local Jaunpur neighbourhoods where customers visit in person.",
  },
  {
    title: "Transparent demo placeholders",
    body: "All contact details on this page are clearly labelled placeholders until configured for a live store.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-ivory">
      {/* Intro Hero (Content structure inspired by reference: headline + highlights + photo) */}
      <section className="border-b border-hairline py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="font-hand text-2xl text-forest mb-1">
              Store identity &amp; customer support
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-charcoal leading-tight">
              Reach your neighbourhood pharmacy — quick counter &amp; enquiry support.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
              {DEMO_STORE_CONFIG.disclaimerNote}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-hairline pt-6 text-xs">
              <div>
                <p className="font-semibold text-charcoal">Counter Support</p>
                <p className="mt-1 text-muted">Walk-in &amp; phone placeholder options</p>
              </div>
              <div>
                <p className="font-semibold text-charcoal">Demo Hours</p>
                <p className="mt-1 text-muted">Mon–Sat &amp; Sunday morning hours</p>
              </div>
              <div>
                <p className="font-semibold text-charcoal">Jaunpur Pilot</p>
                <p className="mt-1 text-muted">Configurable local store directory</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/trust-pharmacist.jpg"
                alt="Pharmacist assisting at a clean apothecary counter"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Enquiry Form + Store Timings & Address Placeholder */}
      <section className="border-b border-hairline bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl bg-forest text-ivory p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-amber-soft shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-ivory">
                    Store Timings (Demo)
                  </h2>
                  <p className="mt-1 text-sm text-ivory/85">
                    {DEMO_STORE_CONFIG.openingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-ivory/20 pt-5">
                <MapPin className="h-5 w-5 text-amber-soft shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-ivory">
                    Store Address Placeholder
                  </h2>
                  <p className="mt-1 text-sm text-ivory/85 leading-relaxed">
                    {DEMO_STORE_CONFIG.addressPlaceholder}
                  </p>
                  <p className="mt-2 text-xs font-mono text-sage">
                    {DEMO_STORE_CONFIG.mapLinkLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-ivory/20 pt-5">
                <Phone className="h-5 w-5 text-amber-soft shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-ivory">
                    Phone Placeholder
                  </h2>
                  <p className="mt-1 text-sm text-ivory/90 tabular-nums">
                    {DEMO_STORE_CONFIG.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-ivory/20 pt-5">
                <Mail className="h-5 w-5 text-amber-soft shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-ivory">
                    Email Placeholder
                  </h2>
                  <p className="mt-1 text-sm font-mono text-ivory/85">
                    {DEMO_STORE_CONFIG.emailPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-ivory p-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-muted">
                Looking for a specific medicine?
              </span>
              <Link
                href={routes.medicines}
                className="text-sm font-semibold text-forest hover:underline"
              >
                Search medicines →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Customers Reach Out + Configurable Store Directory */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal pb-6 border-b border-hairline">
            Why customers reach out
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
            {SUPPORT_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="border-t-2 border-forest pt-4">
                <h3 className="text-base font-semibold text-charcoal">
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
    </div>
  );
}
