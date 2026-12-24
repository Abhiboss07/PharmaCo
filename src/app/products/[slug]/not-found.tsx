import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { routes } from "@/lib/routes";

export default function ProductNotFound() {
  return (
    <div className="bg-ivory py-20">
      <div className="mx-auto max-w-xl px-4 text-center">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          404 · Product Not Found
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-semibold text-charcoal">
          We couldn&apos;t find that demo medicine.
        </h1>
        <p className="mt-3 text-sm text-muted leading-relaxed">
          The product link may be outdated or unavailable in this V1.2 demo
          catalogue.
        </p>
        <Link
          href={routes.medicines}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to medicines catalogue</span>
        </Link>
      </div>
    </div>
  );
}
