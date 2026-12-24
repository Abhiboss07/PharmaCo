import Link from "next/link";
import { DEMO_STORE_CONFIG } from "@/data/demoStore";
import { routes } from "@/lib/routes";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-hairline bg-ivory text-charcoal">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-hairline">
          <div>
            <Link href={routes.home} className="text-lg font-bold text-forest">
              PharmaCo
            </Link>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              Public Demo V1.2 — A reusable storefront template for independent
              Indian retail pharmacies.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={routes.medicines} className="hover:text-forest">
                  Medicines catalogue
                </Link>
              </li>
              <li>
                <Link href={routes.categories} className="hover:text-forest">
                  Health categories
                </Link>
              </li>
              <li>
                <Link href={routes.uploadPrescription} className="hover:text-forest">
                  Upload prescription
                </Link>
              </li>
              <li>
                <Link href={routes.about} className="hover:text-forest">
                  About PharmaCo
                </Link>
              </li>
              <li>
                <Link href={routes.contact} className="hover:text-forest">
                  Store contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Demo Store Info
            </h3>
            <p className="mt-3 text-xs text-muted leading-relaxed">
              {DEMO_STORE_CONFIG.addressPlaceholder}
            </p>
            <p className="mt-2 text-xs text-muted tabular-nums">
              {DEMO_STORE_CONFIG.phonePlaceholder}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Legal &amp; Disclaimers
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href={routes.privacy} className="hover:text-forest">
                  Privacy notice (Demo)
                </Link>
              </li>
              <li>
                <Link href={routes.terms} className="hover:text-forest">
                  Terms of demo use
                </Link>
              </li>
            </ul>
            <p className="mt-3 text-xs text-muted leading-relaxed">
              <strong>Prescription Disclaimer:</strong> No prescriptions are
              submitted, reviewed, or fulfilled in this frontend demo.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted">
          <p>© 2026 PharmaCo Public Demo V1.2. Demonstration template only.</p>
          <p>Target pilot region: Jaunpur, Uttar Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
