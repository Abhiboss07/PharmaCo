# Design Research and Inspiration

**Date:** 2026-12-23  
**Ecosystem Skills Consulted:** `ui-ux-pro-max`, `design-taste-frontend` (Taste v2), `impeccable` v4.8.0 (`craft-floor.md`), `ponytail`, `karpathy-guidelines`.

---

## 1. Challenging Generic Healthcare AI Defaults

Running `ui-ux-pro-max` on `"pharmacy healthcare medical clinic"` surfaces standard industry defaults (cyan `#0891B2`, mint `#ECFEFF`, soft shadows/neumorphism, Hero + Testimonials + CTA). While accessible, adopting those defaults verbatim produces a generic, AI-assembled template.

Following **`design-taste-frontend`** and **`impeccable` (`craft-floor.md`)**, PharmaCo's visual identity is grounded in the **real physical world of a Uttar Pradesh pharmacy and hospital**:
- **Physical Artefacts:** Prescription pads, batch/expiry ledgers, UPFSDA Form 20/21 framed licences on the wall, UPPC pharmacist registration certificates, and billing-counter QR standees.
- **Usage Environment:** Brightly lit retail counters and hospital corridors, scanned primarily on mid-tier Android phones over 4G/3G by patients, families, and Drug Inspectors.
- **Anti-Slop Guardrails (Adopted from `impeccable`):**
  - No repetitive rounded-card grids for every section; use 1px hairline rules, structured tables, and editorial whitespace.
  - No eyebrow/kicker labels above headings.
  - No decorative gradients, glassmorphism, floating badges, or emoji icons.
  - Consistent SVG iconography (Lucide) and `tabular-nums` for all prices (PTR, PTC, MRP), dates, and licence numbers.

## 2. Structural Inspiration Directions

1. **Editorial Public Formulary / Civic Registry:** Inspired by high-trust medical reference publications (BMJ, NHS Service Design Manual, Swiss typographic grids) where legibility, hierarchy, and instant data lookup outrank marketing fluff.
2. **Retail Storefront Character:** Warm, approachable, neighborhood-trustworthy—putting store identity, open/closed hours, pharmacist-on-duty, and medicine search first.
3. **Hospital Pharmacy Character:** Clinical, high-density, transparent—putting parent hospital identity, shift pharmacists, and searchable Manufacturer / Brand / Generic / PTR / PTC / MRP tables first.
