# Design Quality Acceptance Criteria

**Date:** 2026-12-23  
**Verification Gate:** Applied in Phase 2 using Playwright screenshots + `impeccable` craft-floor review before any release.

---

## 1. Visual & Craft Acceptance Checklist

Every built page (Retail Storefront, Hospital Storefront, Admin Panel, QR Standee) must pass **all** criteria on **actual rendered screenshots** at `375px` (mobile), `768px` (tablet), and `1440px` (desktop):

1. **Art-Directed Identity:** Looks like a bespoke healthcare brand (Civic Clinical Ledger / Swiss Medical Precision), not a default shadcn/AI template.
2. **Typography & Bilingual Integrity:** `Newsreader`/`IBM Plex Sans`/`Noto Sans Devanagari` loaded; no clipped Hindi matras; `tabular-nums` aligned in all price/licence columns; no eyebrow/kicker labels.
3. **Colour & Contrast:** Body text `>= 4.5:1`, large text `>= 3:1`; zero decorative gradients or glassmorphism; semantic status colours clear for In Stock / Low Stock / Out of Stock / Overdue.
4. **Layout Restraint:** Sections composed with whitespace and 1px hairline rules rather than repetitive rounded cards; zero horizontal overflow at `375px`.
5. **Intentional Motion:** Subtle, fast (`<= 200ms`), respects `prefers-reduced-motion: reduce`, zero animation delaying medicine lookup.
6. **Real-World Healthcare Credibility:** Drug licences, pharmacist photo/UPPC number, last-updated timestamp, and QR code are immediately scannable within 3 seconds of page load.
7. **Browser-Surface Polish:** Custom focus rings, text-selection colour, and clean print stylesheet (`@media print`) for the counter QR standee.

## 2. Rejection Trigger
If a rendered Playwright screenshot looks generic, cluttered with repetitive cards, or fails mobile readability at `375px`, it **must be redesigned** before Phase 2 completion.
