import { Suspense } from "react";
import type { Metadata } from "next";
import { MedicinesPageClient } from "@/components/products/MedicinesPageClient";

export const metadata: Metadata = {
  title: "Medicines Catalogue | PharmaCo Public Demo",
  description:
    "Search and filter demo medicines, vitamins, skincare, and home medical devices.",
};

export default function MedicinesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted">
          Loading medicines catalogue...
        </div>
      }
    >
      <MedicinesPageClient />
    </Suspense>
  );
}
