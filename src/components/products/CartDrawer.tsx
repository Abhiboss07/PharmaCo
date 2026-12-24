"use client";

import { useEffect } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import type { PharmacyProduct } from "@/types/pharmacy";

export interface CartEntry {
  product: PharmacyProduct;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const total = items.reduce(
    (sum, item) => sum + item.product.priceInr * item.quantity,
    0
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="animate-backdrop-in fixed inset-0 z-50 flex justify-end bg-charcoal/50"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-ivory border-l border-hairline shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
          <div>
            <h2 id="cart-drawer-title" className="text-lg font-semibold text-charcoal">
              Demo Inquiry List
            </h2>
            <p className="text-xs text-muted">
              Frontend demo only — checkout is not connected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo list"
            className="rounded-full p-2 text-charcoal hover:bg-stone cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-charcoal">
                Your demo list is empty.
              </p>
              <p className="mt-1 text-xs text-muted">
                Add medicines or health essentials from the catalog to preview
                list behaviour.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-charcoal truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {product.packSize} · ₹{product.priceInr} each
                    </p>

                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="rounded-full border border-hairline bg-white p-1 text-charcoal hover:border-forest cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="text-sm font-medium tabular-nums px-1">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="rounded-full border border-hairline bg-white p-1 text-charcoal hover:border-forest cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-sm font-semibold text-forest tabular-nums">
                      ₹{product.priceInr * quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => onRemove(product.id)}
                      className="text-muted hover:text-[#991B1B] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-hairline bg-white px-6 py-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Indicative Demo Total</span>
            <span className="text-lg font-semibold text-forest tabular-nums">
              ₹{total}
            </span>
          </div>
          <p className="text-xs text-muted">
            Orders, payments, and live stock reservations are intentionally
            disabled in Public Demo V1.
          </p>
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="w-full rounded-full border border-hairline py-2 text-xs font-medium text-charcoal hover:bg-stone cursor-pointer"
            >
              Clear demo list
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
