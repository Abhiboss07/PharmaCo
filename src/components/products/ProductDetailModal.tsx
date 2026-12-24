"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AlertCircle, Plus, X } from "lucide-react";
import type { PharmacyProduct } from "@/types/pharmacy";

interface ProductDetailModalProps {
  product: PharmacyProduct | null;
  onClose: () => void;
  onAddToCart: (product: PharmacyProduct) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;
  const isOut = product.availability === "out_of_stock";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-xl overflow-hidden rounded-xl bg-ivory border border-hairline shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full bg-stone">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 576px"
            className="object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-3 right-3 rounded-full bg-white/90 p-2 text-charcoal hover:bg-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-muted">
                {product.brand} · {product.dosageForm}
              </p>
              <h3
                id="product-modal-title"
                className="mt-1 text-xl font-semibold text-charcoal"
              >
                {product.name}
              </h3>
            </div>
            <p className="text-xl font-semibold text-forest tabular-nums shrink-0">
              ₹{product.priceInr}
            </p>
          </div>

          <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-hairline py-4 text-sm">
            <div>
              <dt className="text-xs text-muted">Composition</dt>
              <dd className="mt-0.5 font-mono text-xs text-charcoal">
                {product.genericComposition}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Pack Size</dt>
              <dd className="mt-0.5 text-charcoal">{product.packSize}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Prescription</dt>
              <dd className="mt-0.5 text-charcoal">
                {product.prescriptionRequired
                  ? "Required (Rx Demo Item)"
                  : "Not required (OTC Demo Item)"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Storage Note</dt>
              <dd className="mt-0.5 text-charcoal">{product.storageNote}</dd>
            </div>
          </dl>

          <p className="mt-4 text-sm text-muted leading-relaxed">
            {product.summary}
          </p>

          <div className="mt-4 flex items-start gap-2 rounded-lg bg-stone/70 p-3 text-xs text-charcoal">
            <AlertCircle className="h-4 w-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Demo entry only. Product information is illustrative and not a
              substitute for professional medical advice.
            </span>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 text-sm font-medium text-charcoal hover:bg-stone cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              disabled={isOut}
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold ${
                isOut
                  ? "bg-stone text-muted cursor-not-allowed"
                  : "bg-forest text-ivory hover:bg-forest-hover cursor-pointer"
              }`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{isOut ? "Out of stock" : "Add to demo list"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
