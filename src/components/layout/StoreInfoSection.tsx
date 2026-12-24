import { Clock, MapPin, Phone } from "lucide-react";
import { DEMO_STORE_CONFIG } from "@/data/demoStore";

interface StoreInfoSectionProps {
  onOpenContact: () => void;
}

export function StoreInfoSection({ onOpenContact }: StoreInfoSectionProps) {
  return (
    <section id="store-info" className="bg-forest text-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="font-hand text-2xl text-amber-soft mb-1">
              Visit or reach out
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ivory">
              Local pharmacy identity (Configurable Demo)
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed">
              {DEMO_STORE_CONFIG.disclaimerNote}
            </p>

            <button
              type="button"
              onClick={onOpenContact}
              className="mt-6 inline-flex items-center rounded-full bg-amber-soft px-5 py-2.5 text-sm font-semibold text-charcoal hover:bg-[#c88d3b] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Open Contact Placeholder
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-ivory/20 pt-6 lg:border-t-0 lg:pt-0">
            <div className="border-l border-ivory/20 pl-5">
              <div className="flex items-center gap-2 text-xs font-mono text-sage">
                <MapPin className="h-4 w-4 text-amber-soft" aria-hidden="true" />
                <span>STORE ADDRESS PLACEHOLDER</span>
              </div>
              <p className="mt-2 text-sm text-ivory/90 leading-relaxed">
                {DEMO_STORE_CONFIG.addressPlaceholder}
              </p>
              <p className="mt-2 text-xs text-ivory/65">
                {DEMO_STORE_CONFIG.mapLinkLabel}
              </p>
            </div>

            <div className="border-l border-ivory/20 pl-5 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-sage">
                  <Phone className="h-4 w-4 text-amber-soft" aria-hidden="true" />
                  <span>CONTACT PLACEHOLDER</span>
                </div>
                <p className="mt-1.5 text-sm text-ivory/90 tabular-nums">
                  {DEMO_STORE_CONFIG.phonePlaceholder}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-sage">
                  <Clock className="h-4 w-4 text-amber-soft" aria-hidden="true" />
                  <span>DEMO OPENING HOURS</span>
                </div>
                <p className="mt-1.5 text-sm text-ivory/90">
                  {DEMO_STORE_CONFIG.openingHours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
