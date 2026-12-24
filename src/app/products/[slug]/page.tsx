import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, CheckCircle2, FileUp } from "lucide-react";
import { ProductAddButton } from "@/components/products/ProductAddButton";
import { FEATURED_PRODUCTS } from "@/data/demoStore";
import { getCategoryById, getProductBySlug, routes } from "@/lib/routes";

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found | PharmaCo Public Demo" };
  }
  return {
    title: `${product.name} | PharmaCo Public Demo`,
    description: product.summary,
  };
}

const AVAILABILITY_META = {
  in_stock: { label: "In stock", className: "bg-sage text-forest" },
  low_stock: {
    label: "Limited stock",
    className: "bg-[#FEF3C7] text-amber-text",
  },
  out_of_stock: {
    label: "Out of stock",
    className: "bg-[#FEE2E2] text-[#991B1B]",
  },
} as const;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryById(product.category);
  const status = AVAILABILITY_META[product.availability];
  const mockSku = `PHC-DEMO-${product.id.replace("prod-", "").toUpperCase().slice(0, 8)}`;

  const related = FEATURED_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).concat(
    FEATURED_PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    )
  ).slice(0, 3);

  return (
    <div className="bg-ivory py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline">
          <Link
            href={routes.medicines}
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to medicines catalogue</span>
          </Link>

          {category && (
            <Link
              href={routes.medicinesByCategory(category.id)}
              className="text-xs font-medium text-muted hover:text-forest"
            >
              Category: {category.name} ({category.hindiName})
            </Link>
          )}
        </div>

        {/* Clean Commerce Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-hairline bg-white">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            {/* Mock Demo Highlights Box */}
            <div className="rounded-xl border border-hairline bg-white p-5 space-y-3">
              <h2 className="text-sm font-semibold text-charcoal">
                Demo listing highlights
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-muted">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Standard pack unit: {product.packSize} ({product.dosageForm})</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Storage guidance (demo): {product.storageNote}</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Counter verification:{" "}
                    {product.prescriptionRequired
                      ? "Original doctor prescription checked at counter"
                      : "Available without prescription in demo"}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
              >
                Demo Status: {status.label}
              </span>
              <span className="rounded-full bg-stone px-3 py-1 text-xs font-mono text-charcoal">
                {product.prescriptionRequired ? "Rx Required" : "OTC Demo Item"}
              </span>
              <span className="rounded-full border border-hairline bg-white px-3 py-1 text-xs font-mono text-muted">
                Demo Ref: {mockSku}
              </span>
            </div>

            <p className="mt-4 text-sm font-medium text-muted">
              {product.brand} · {product.dosageForm}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              {product.name}
            </h1>

            <p className="mt-4 text-3xl font-semibold text-forest tabular-nums">
              ₹{product.priceInr}
              <span className="ml-2 text-sm font-normal text-muted">
                ({product.packSize} · Indicative Demo MRP)
              </span>
            </p>

            <p className="mt-5 text-sm sm:text-base text-charcoal/90 leading-relaxed">
              {product.summary}
            </p>

            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-hairline py-5 text-sm">
              <div>
                <dt className="text-xs text-muted">Generic Composition</dt>
                <dd className="mt-1 font-mono text-xs text-charcoal">
                  {product.genericComposition}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Brand / Manufacturer (Demo Placeholder)</dt>
                <dd className="mt-1 text-charcoal">{product.brand} (Illustrative Demo)</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Pack Size &amp; Form</dt>
                <dd className="mt-1 text-charcoal">
                  {product.packSize} · {product.dosageForm}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Prescription Status</dt>
                <dd className="mt-1 text-charcoal">
                  {product.prescriptionRequired
                    ? "Valid prescription required"
                    : "Over-the-counter (OTC)"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Storage Note</dt>
                <dd className="mt-1 text-charcoal">{product.storageNote}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Demo Batch / Expiry</dt>
                <dd className="mt-1 font-mono text-xs text-muted">
                  Illustrative placeholder (configured per store)
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ProductAddButton product={product} />
              {product.prescriptionRequired && (
                <Link
                  href={routes.uploadPrescription}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-5 py-3 text-sm font-medium text-charcoal hover:border-forest transition-colors"
                >
                  <FileUp className="h-4 w-4 text-forest" aria-hidden="true" />
                  <span>Upload prescription (Demo)</span>
                </Link>
              )}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-stone/70 p-4 text-xs text-charcoal leading-relaxed">
              <AlertCircle
                className="h-4 w-4 text-forest shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Illustrative demo listing only. PharmaCo V1.2 does not make
                clinical claims, process live orders, or verify stock against a
                physical pharmacy.
              </span>
            </div>
          </div>
        </div>

        {/* Related Demo Products */}
        <section className="mt-16 border-t border-hairline pt-12">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-charcoal">
              More in the demo catalogue
            </h2>
            <Link
              href={routes.medicines}
              className="text-sm font-medium text-forest hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link
                key={item.id}
                href={routes.product(item.slug)}
                className="group border-b border-hairline pb-5 block"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-stone">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-xs text-muted">
                  {item.brand} · {item.packSize}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-charcoal group-hover:text-forest transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-sm font-semibold text-forest tabular-nums shrink-0">
                    ₹{item.priceInr}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
