"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useCart } from "@/components/layout/CartProvider";
import type { PharmacyProduct } from "@/types/pharmacy";

export function ProductAddButton({ product }: { product: PharmacyProduct }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const isOut = product.availability === "out_of_stock";

  function handleClick() {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      type="button"
      disabled={isOut}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
        isOut
          ? "bg-stone text-muted cursor-not-allowed"
          : added
          ? "bg-forest-hover text-ivory"
          : "bg-forest text-ivory hover:bg-forest-hover active:scale-[0.985] cursor-pointer"
      }`}
    >
      {added ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Added to demo list</span>
        </>
      ) : (
        <>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{isOut ? "Currently out of stock" : "Add to demo list"}</span>
        </>
      )}
    </button>
  );
}
