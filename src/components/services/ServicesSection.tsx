import { PHARMACY_SERVICES } from "@/data/demoStore";

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-hairline bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-hairline">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
            Pharmacy services
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted">
            Services are configured per client pharmacy. Items marked{" "}
            <span className="font-medium text-charcoal">Illustrative Example</span>{" "}
            are shown to demonstrate template capabilities and are not active in
            this V1 demo.
          </p>
        </div>

        {/* Hairline Editorial List (distinct from card grids) */}
        <div className="divide-y divide-hairline">
          {PHARMACY_SERVICES.map((srv, idx) => (
            <div
              key={srv.id}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <div className="md:col-span-4 flex items-baseline gap-3">
                <span className="font-mono text-xs text-muted">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-semibold text-charcoal">
                  {srv.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm text-muted leading-relaxed">
                  {srv.description}
                </p>
                <p className="mt-1 text-xs text-charcoal/80">{srv.detailNote}</p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                    srv.isAvailableInDemo
                      ? "bg-sage text-forest"
                      : "bg-stone text-charcoal"
                  }`}
                >
                  {srv.statusLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
