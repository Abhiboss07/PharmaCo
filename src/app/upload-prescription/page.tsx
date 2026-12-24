import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrescriptionSection } from "@/components/prescription/PrescriptionSection";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Upload Prescription (Demo) | PharmaCo Public Demo",
  description:
    "Frontend-only prescription validation demo. No files are uploaded or stored.",
};

export default function UploadPrescriptionPage() {
  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={routes.medicines}
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline mb-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Browse medicines</span>
          </Link>
          <p className="font-hand text-2xl text-forest mb-1">
            Clear &amp; privacy-first
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-charcoal">
            Prescription assistance (Frontend Demo)
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-muted max-w-2xl">
            Test client-side file type and size validation before a live pharmacy
            backend is connected. Nothing leaves your browser.
          </p>
        </div>
      </section>

      <PrescriptionSection />
    </div>
  );
}
