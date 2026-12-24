# Typography and Layout Guidelines

**Date:** 2026-12-23  
**Languages:** English (`en`) & Hindi (`hi` — Devanagari script)

---

## 1. Typography System

| Role | English Font | Hindi Fallback / Companion | Rationale |
| :--- | :--- | :--- | :--- |
| **Display / Page Headings (Retail)** | `Newsreader` (600, 700) | `Noto Sans Devanagari` | Editorial warmth & institutional authority |
| **Display / Page Headings (Hospital)** | `IBM Plex Sans` (600, 700) | `Noto Sans Devanagari` | Clinical clarity & neutrality |
| **UI, Body & Tables** | `IBM Plex Sans` (400, 500, 600) | `Noto Sans Devanagari` | Exceptional legibility at small sizes, clean `tabular-nums` |
| **Codes / Licences / Batch IDs** | `IBM Plex Mono` (400, 500) | — | Clear distinction between `0`/`O` and `1`/`I` in Form 20/21 & UPPC numbers |

### Typographic Rules
- Self-host fonts via `next/font/google` (zero external runtime font-CDN flash).
- Apply `font-variant-numeric: tabular-nums` on all prices (PTR, PTC, MRP), dates, and licence numbers.
- Body line length capped at `65–75ch`; no eyebrow/kicker labels above headings.
- Hindi (`hi`) text receives `line-height: 1.65` to accommodate Devanagari matras cleanly without clipping.

## 2. Layout & Composition Rules

- **Asymmetric Header & Verification Strip:** Store/Hospital name and open status on the left; instant language toggle (`EN / हिं`), Last-Updated badge, and QR quick-view on the right.
- **No Card-Grid Soup:** Use 1px hairline dividers (`--border-hairline`) and structured horizontal bands for Licences and Pharmacist Duty Roster—reserve elevated surfaces only for the interactive Medicine Stock Table, Search Bar, and Counter QR modal/standee.
- **Mobile-First Stock Lookup (375px):**
  - Search input sticky or immediately accessible above the fold.
  - On mobile (`< 768px`), hospital stock rows stack cleanly into a structured 2-column key-value ledger (Brand/Generic + MRP/PTC/PTR) rather than forcing horizontal scrollbars.
  - On desktop (`>= 1024px`), full multi-column sortable/filterable table with crisp 1px borders.
