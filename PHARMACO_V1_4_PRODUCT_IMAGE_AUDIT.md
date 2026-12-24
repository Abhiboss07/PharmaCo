# PharmaCo V1.4 — Project Inspection, Backup & Product Image Audit

**Date:** 2026-12-24  
**Repository:** `/home/abhiboss/Projects/PharmaCo`  
**Baseline:** PharmaCo V1.3 (Next.js `16.5.3` App Router, TypeScript, Tailwind CSS v4)  
**Local Server Checked:** `http://localhost:3100` (`HTTP 200`)  
**Status:** Inspection & Audit Only (Zero application code or images modified in Part 1)

---

## 1. Repository Baseline & Git Status

- **Branch:** `main`
- **Modified tracked files (`M`):** `README.md`, `package-lock.json`, `package.json`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- **Untracked files/directories (`??`):** `PHARMACO_DEMO_V1_REPORT.md`, `PHARMACO_V1_1_VISUAL_ENHANCEMENT_REPORT.md`, `PHARMACO_V1_2_MULTIPAGE_REPORT.md`, `docs/`, `public/images/`, `src/app/about/`, `src/app/categories/`, `src/app/contact/`, `src/app/medicines/`, `src/app/privacy/`, `src/app/products/`, `src/app/terms/`, `src/app/upload-prescription/`, `src/components/`, `src/data/`, `src/lib/`, `src/types/`
- **Ignored (`!!`):** `.next/`, `next-env.ts` (`next-env.d.ts`), `node_modules/`, `tsconfig.tsbuildinfo`
- **Dependencies (`package.json`):** `next` (`16.5.3`), `react` (`19.3.1`), `react-dom` (`19.3.1`), `lucide-react` (`^1.96.0`), `zod` (`^4.6.7`).

### Existing Public Image Assets (`public/images/`)
| Asset Path | File Size | Primary Subject |
| :--- | :---: | :--- |
| `/images/hero-pharmacy.jpg` | `701K` | Contemporary pharmacy interior with oak/forest shelves & pharmacist at counter |
| `/images/trust-pharmacist.jpg` | `620K` | Pharmacist holding a prescription at wooden counter with blister packs & bottles |
| `/images/health-essentials.jpg` | `642K` | Overhead flatlay: amber bottle, ceramic mortar, digital thermometer, cream tube |
| `/images/editorial-wellness.jpg` | `663K` | Morning tabletop: water glass, halved citrus, linen notebook, amber bottle |

### Baseline Screenshots Captured
- `/home/abhiboss/.gemini/antigravity/brain/a5817cb0-0930-4660-9469-9bdc521cea6c/v1_4_baseline_medicines.png`
- `/home/abhiboss/.gemini/antigravity/brain/a5817cb0-0930-4660-9469-9bdc521cea6c/v1_4_baseline_paracetamol_pdp.png`

---

## 2. Backup Location & Verification

- **Archive Path:** `/home/abhiboss/Projects/PharmaCo-backups/pharmaco_v1_3_backup_20261224_0816.tar.gz`
- **Exclusions:** `node_modules` and `.next`
- **Verification:** `ls -lh` confirmed `2.8M`; `tar -tzf ... | wc -l` verified `183` archived entries with exit code `0`.

---

## 3. Complete 12-Product Image Audit Table

All 12 products in `FEATURED_PRODUCTS` (`src/data/demoStore.ts`) currently share only **3** local images (`trust-pharmacist.jpg`, `health-essentials.jpg`, `editorial-wellness.jpg`).

| Product | Slug | Category | Form | Current image | Image subject | Accuracy | Issue | Proposed replacement | Source | Licence status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Paracetamol Tablets IP 650 mg** | `paracetamol-tablets-ip-650-mg` | `medicines` | Oral Tablet (Strip of 15) | `/images/trust-pharmacist.jpg` | Pharmacist holding prescription at counter with generic blisters | **Questionable** | Depicts a pharmacist portrait/scene rather than a dedicated tablet blister product shot | `/images/products/paracetamol-650.jpg` (or `.svg` neutral blister pack) | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Azithromycin Tablets IP 500 mg** | `azithromycin-tablets-ip-500-mg` | `medicines` | Film-Coated Tablet (Strip of 5) | `/images/trust-pharmacist.jpg` | Pharmacist holding prescription at counter | **Questionable** | Same pharmacist scene reused; does not show a 5-tablet Rx blister pack | `/images/products/rx-tablet-strip.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Cholecalciferol Softgel 60,000 IU** | `cholecalciferol-softgel-60000-iu` | `vitamins` | Soft Gelatin Capsule (Box of 4) | `/images/health-essentials.jpg` | Amber bottle, mortar, thermometer, cream tube | **Incorrect** | Shows thermometer & cream tube alongside amber bottle; no softgel capsules | `/images/products/vitamin-d3-softgel.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **WHO-Formula Oral Rehydration Salts** | `who-formula-oral-rehydration-salts` | `wellness` | Oral Powder (Sachet, Pack of 5) | `/images/editorial-wellness.jpg` | Water glass, citrus, notebook, amber bottle | **Incorrect** | Shows citrus & notebook; does not depict ORS powder sachets | `/images/products/ors-sachet.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Flexible-Tip Digital Thermometer** | `flexible-tip-digital-thermometer` | `medical-devices` | Diagnostic Device | `/images/health-essentials.jpg` | Amber bottle, mortar, thermometer, cream tube | **Questionable** | Thermometer is visible, but surrounded by unrelated mortar, bottle, and cream tube | `/images/products/digital-thermometer.jpg` | New neutral studio/illustrative demo asset (or tight crop) | Original demo artwork (pending creation/approval) |
| **Automatic Upper-Arm BP Monitor** | `automatic-upper-arm-bp-monitor` | `medical-devices` | Diagnostic Device + Cuff | `/images/health-essentials.jpg` | Amber bottle, mortar, thermometer, cream tube | **Incorrect** | No blood-pressure monitor or cuff is shown in the image | `/images/products/bp-monitor.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Fragrance-Free Barrier Repair Lotion** | `fragrance-free-barrier-repair-lotion` | `skincare` | Topical Lotion (200 ml Pump) | `/images/health-essentials.jpg` | Amber bottle, mortar, thermometer, cream tube | **Questionable** | Cream tube is visible, but accompanied by thermometer & mortar | `/images/products/barrier-lotion.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Tear-Free Mild Baby Cleansing Wash** | `tear-free-mild-baby-cleansing-wash` | `baby-care` | Liquid Cleanser (200 ml Bottle) | `/images/health-essentials.jpg` | Amber bottle, mortar, thermometer, cream tube | **Incorrect** | Shows thermometer & mortar; not a baby wash bottle | `/images/products/baby-wash.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Chlorhexidine Mouthwash 0.2% w/v** | `chlorhexidine-mouthwash-0-2` | `personal-care` | Oral Rinse (150 ml Bottle) | `/images/editorial-wellness.jpg` | Water glass, citrus, notebook, amber bottle | **Incorrect** | Shows citrus & notebook; does not depict an oral rinse bottle | `/images/products/mouthwash-bottle.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Metformin Hydrochloride SR 500 mg** | `metformin-hydrochloride-sr-500-mg` | `medicines` | Sustained Release Tablet | `/images/trust-pharmacist.jpg` | Pharmacist holding prescription at counter | **Questionable** | Same pharmacist scene reused for an out-of-stock tablet entry | `/images/products/metformin-sr-500.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Vitamin B-Complex with Zinc Capsules** | `vitamin-b-complex-with-zinc-capsules` | `vitamins` | Hard Gelatin Capsule (Strip of 15) | `/images/health-essentials.jpg` | Amber bottle, mortar, thermometer, cream tube | **Incorrect** | Shows thermometer & mortar; no vitamin capsules/bottle focus | `/images/products/bcomplex-capsules.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |
| **Matte Broad-Spectrum Sunscreen SPF 50** | `matte-broad-spectrum-sunscreen-spf-50` | `skincare` | Topical Gel (50 g Tube) | `/images/editorial-wellness.jpg` | Water glass, citrus, notebook, amber bottle | **Incorrect** | Shows water glass, citrus, and notebook; no sunscreen tube | `/images/products/sunscreen-spf50.jpg` | New neutral studio/illustrative demo asset | Original demo artwork (pending creation/approval) |

---

## 4. Special Priority: Paracetamol 650 mg Audit

- **Catalogue Card (`/medicines` & `/`):** Uses `/images/trust-pharmacist.jpg` (`aspect-[16/10]`, `object-cover`).
- **Product Detail Page (`/products/paracetamol-tablets-ip-650-mg`):** Uses the exact same `/images/trust-pharmacist.jpg` (`aspect-[4/3]`, `object-cover`).
- **Findings:**
  - Path is valid and consistent between card and PDP.
  - However, the photo depicts a **pharmacist holding a prescription** rather than a dedicated Paracetamol 650 mg tablet/blister presentation.
- **Requirement for Replacement:** Must depict a clean, neutral generic tablet blister strip (or neutral unbranded tablet carton + blister) on warm ivory/stone—**without** thermometers, BP monitors, vitamins, unrelated equipment, or real-brand impersonation.

---

## 5. Catalogue & PDP Consistency Findings

1. **Card vs. PDP Mapping:** Both `ProductCatalog.tsx` and `src/app/products/[slug]/page.tsx` read `product.image` from `FEATURED_PRODUCTS`. There are **zero** broken paths and **zero** card-to-PDP image mismatches.
2. **Duplicate Asset Overuse:** 12 products share only 3 images (`health-essentials.jpg` used 6 times; `trust-pharmacist.jpg` used 3 times; `editorial-wellness.jpg` used 3 times), causing adjacent cards in the 3-column grid to look identical and creating form/category mismatches (e.g., BP monitor showing a thermometer/mortar, sunscreen showing citrus/notebook).
3. **Aspect Ratio Consistency:** Catalogue cards use `aspect-[16/10]` while PDP uses `aspect-[4/3]`; both use `object-cover`, so future product images should keep centered framing with generous margins to avoid edge clipping across both ratios.

---

## 6. Outstanding Decisions & Assets Requiring Approval

1. **Asset Sourcing Method for the 12 Product Images:**
   - Option A: Retry local studio product generation via `image-generator` (when `gemini-nano-banana-3` capacity is available) to create cohesive, warm-ivory unbranded studio photos for each product.
   - Option B: Source verified CC0/Pexels/Unsplash product photos locally into `public/images/products/` with documented URLs and licences (or crisp neutral vector/editorial packaging illustrations for items where stock photos are unavailable).
2. **Await Parts 2–4 of the V1.4 Prompt** before modifying any application code or replacing images.
