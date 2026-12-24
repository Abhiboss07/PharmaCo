"use client";

import { useState } from "react";
import { CheckCircle2, FileText, Lock, UploadCloud, AlertTriangle } from "lucide-react";
import { validatePrescriptionFile } from "@/lib/validators";

export function PrescriptionSection() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [validatedSummary, setValidatedSummary] = useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setErrorMsg(null);
    setValidatedSummary(null);

    if (!file) {
      setSelectedFile(null);
      return;
    }

    const result = validatePrescriptionFile(file, notes);
    if (!result.success) {
      setSelectedFile(null);
      setErrorMsg(result.error.issues[0]?.message ?? "Invalid file.");
      return;
    }

    setSelectedFile(file);
  }

  function handleDemoValidate(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setValidatedSummary(null);

    if (!selectedFile) {
      setErrorMsg("Please choose a JPG, PNG, or PDF prescription file first.");
      return;
    }

    const result = validatePrescriptionFile(selectedFile, notes);
    if (!result.success) {
      setErrorMsg(result.error.issues[0]?.message ?? "Validation failed.");
      return;
    }

    const sizeKb = Math.max(1, Math.round(selectedFile.size / 1024));
    setValidatedSummary(
      `Validated locally in your browser: "${selectedFile.name}" (${sizeKb} KB). No file was uploaded or stored on any server.`
    );
  }

  return (
    <section id="prescription" className="border-b border-hairline bg-ivory py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Clear Instructions & Privacy Notice */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal">
              Prescription assistance
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              Preview how patients can attach a doctor&apos;s prescription for
              store verification. Place the paper flat in good daylight before
              capturing.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-charcoal border-t border-hairline pt-6">
              <li className="flex items-start gap-2.5">
                <FileText className="h-4 w-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Accepted formats:</strong> JPG, PNG, or PDF (maximum 5 MB).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock className="h-4 w-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Privacy-conscious demo:</strong> Validation runs
                  entirely inside your browser. Files are never transmitted or
                  saved.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 text-amber-text shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Demo limitation:</strong> Actual pharmacist
                  prescription processing is not connected in V1.
                </span>
              </li>
            </ul>
          </div>

          {/* Right: Interactive Frontend-Only Upload & Validation */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleDemoValidate}
              className="rounded-xl border border-hairline bg-white p-6 sm:p-8"
            >
              <label
                htmlFor="rx-file-input"
                className="flex flex-col items-center justify-center rounded-lg border border-dashed border-forest/35 bg-ivory px-6 py-8 text-center cursor-pointer hover:bg-sage/30 transition-colors duration-150"
              >
                <UploadCloud className="h-8 w-8 text-forest mb-2.5" aria-hidden="true" />
                <span className="text-sm font-semibold text-charcoal">
                  {selectedFile ? selectedFile.name : "Select prescription file (JPG, PNG, PDF)"}
                </span>
                <span className="mt-1 text-xs text-muted">
                  Max 5 MB · Checked locally on your device
                </span>
                <input
                  id="rx-file-input"
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <div className="mt-5">
                <label
                  htmlFor="rx-notes"
                  className="block text-sm font-medium text-charcoal"
                >
                  Optional note for demo preview
                </label>
                <textarea
                  id="rx-notes"
                  rows={2}
                  maxLength={240}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Example: Check availability for 10-day course..."
                  className="mt-1.5 w-full rounded-lg border border-hairline bg-ivory px-3.5 py-2 text-sm text-charcoal placeholder:text-muted focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg bg-[#FEE2E2] px-4 py-3 text-sm text-[#991B1B]"
                >
                  {errorMsg}
                </div>
              )}

              {validatedSummary && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg bg-sage px-4 py-3 text-sm text-forest"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{validatedSummary}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-muted">
                  Frontend validation only — nothing is sent to a pharmacy.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  Validate prescription (Demo)
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
