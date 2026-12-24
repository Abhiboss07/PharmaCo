import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Terms of Demo Use | PharmaCo Public Demo",
  description: "Illustrative terms and disclaimers for PharmaCo Public Demo V1.2.",
};

export default function TermsPage() {
  return (
    <div className="bg-ivory py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="pb-6 border-b border-hairline">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Illustrative Demo Terms
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-charcoal">
                Terms of demonstration use
              </h1>
            </div>

            <section className="space-y-3 text-sm sm:text-base text-charcoal/90 leading-relaxed">
              <h2 className="text-lg font-semibold text-charcoal">
                1. Demonstration purpose only
              </h2>
              <p>
                This website is a non-commercial visual and functional
                demonstration of the PharmaCo storefront template. Product
                prices, pack sizes, stock statuses, store addresses, and phone
                numbers are illustrative placeholders.
              </p>
            </section>

            <section className="space-y-3 text-sm sm:text-base text-charcoal/90 leading-relaxed">
              <h2 className="text-lg font-semibold text-charcoal">
                2. No orders, payments, or medical advice
              </h2>
              <p>
                No orders are accepted, no payments are processed, and no medical
                advice or pharmacist consultations are provided through this
                demo. Health guidance articles are for general informational
                awareness only.
              </p>
            </section>

            <section className="space-y-3 text-sm sm:text-base text-charcoal/90 leading-relaxed">
              <h2 className="text-lg font-semibold text-charcoal">
                3. No legal or regulatory certification
              </h2>
              <p>
                PharmaCo does not claim legal review, government endorsement, or
                automatic regulatory compliance. Individual pharmacy clients are
                responsible for verifying their own disclosures and licences.
              </p>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-hairline bg-stone">
              <Image
                src="/images/health-essentials.jpg"
                alt="Minimalist healthcare essentials on warm ivory linen"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-xl border border-hairline bg-white p-5 space-y-2">
              <h2 className="text-sm font-semibold text-charcoal">
                Explore the storefront
              </h2>
              <p className="text-xs text-muted leading-relaxed">
                Return to{" "}
                <Link href={routes.medicines} className="text-forest font-medium hover:underline">
                  Medicines Catalogue
                </Link>{" "}
                or read our{" "}
                <Link href={routes.privacy} className="text-forest font-medium hover:underline">
                  Demo Privacy Notice
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
