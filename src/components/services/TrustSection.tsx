import Image from "next/image";

const TRUST_PILLARS = [
  {
    title: "Pharmacist-led verification",
    detail:
      "Designed around real counter workflows where a registered pharmacist reviews prescriptions and clarifies dosage instructions in person.",
  },
  {
    title: "Clear pack & composition details",
    detail:
      "Every listing separates brand name, generic salt composition, pack size, and indicative MRP—making comparison effortless for families.",
  },
  {
    title: "Honest store & regulatory placeholders",
    detail:
      "This V1 public demo uses clearly labelled placeholder credentials. Real client stores configure their own verified licence and pharmacist records.",
  },
];

export function TrustSection() {
  return (
    <section className="border-b border-hairline bg-sage/55 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Documentary Pharmacist Photography */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone">
              <Image
                src="/images/trust-pharmacist.jpg"
                alt="Pharmacist carefully reviewing a prescription and organizing medicine blister packs at the apothecary counter"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Editorial Trust Pillars with Hairline Rules */}
          <div className="lg:col-span-6">
            <p className="font-hand text-2xl text-forest mb-1">
              Built for real neighbourhood care
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              A digital storefront that feels as dependable as your local counter.
            </h2>

            <div className="mt-8 border-t border-charcoal/15">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="py-5 border-b border-charcoal/15"
                >
                  <h3 className="text-base font-semibold text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
