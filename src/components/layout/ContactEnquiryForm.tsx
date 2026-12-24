"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Medicine Availability");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmittedNote(null);

    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number to preview the enquiry.");
      return;
    }

    setSubmittedNote(
      `Demo preview validated for ${name.trim()} (${topic}). In V1.2, no message is transmitted to a live pharmacy or WhatsApp.`
    );
  }

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit}
      className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-4"
    >
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-forest">
          Send a message (Demo)
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-charcoal">
          Tell us what you would like help with.
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Preview how customers submit medicine availability or counter enquiries.
          Frontend validation only—no data is sent.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-medium text-charcoal">
            Full name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            aria-invalid={Boolean(error && !name.trim())}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1 w-full rounded-lg border border-hairline bg-ivory px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-medium text-charcoal">
            Phone number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            aria-invalid={Boolean(error && !phone.trim())}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 00000 00000"
            className="mt-1 w-full rounded-lg border border-hairline bg-ivory px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium text-charcoal">
            Email (optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-lg border border-hairline bg-ivory px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
          />
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-xs font-medium text-charcoal">
            Topic of interest
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1 w-full rounded-lg border border-hairline bg-ivory px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
          >
            <option>Medicine Availability</option>
            <option>Prescription Assistance</option>
            <option>Home Medical Devices</option>
            <option>Store Timings &amp; Directions</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-msg" className="block text-xs font-medium text-charcoal">
          Your question or medicine note
        </label>
        <textarea
          id="contact-msg"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Example: Checking pack availability before visiting the counter..."
          className="mt-1 w-full rounded-lg border border-hairline bg-ivory px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/30"
        />
      </div>

      {error && (
        <div role="alert" className="rounded-lg bg-[#FEE2E2] px-4 py-2.5 text-xs text-[#991B1B]">
          {error}
        </div>
      )}

      {submittedNote && (
        <div role="status" className="flex items-start gap-2 rounded-lg bg-sage px-4 py-3 text-xs text-forest">
          <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submittedNote}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <p className="text-xs text-muted">
          Demo preview only — nothing is transmitted.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest-hover transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Preview Enquiry (Demo)</span>
        </button>
      </div>
    </form>
  );
}
