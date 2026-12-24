# PharmaCo V1.4 — Image Creation, Mapping & Product Detail Plan

**Date:** 2026-12-24  
**Repository:** `/home/abhiboss/Projects/PharmaCo`  
**Audit Reference:** `PHARMACO_V1_4_PRODUCT_IMAGE_AUDIT.md`  
**Status:** Planning Only (Awaiting Parts 3 & 4 before implementation)

---

## 1. Image-Generation Capability Assessment

- **Available Tool:** Workspace `image-generator` subagent (`gemini-nano-banana-3`).
- **Observed Reliability in This Session (`2026-12-23`):**
  - **Succeeded:** 4 editorial images (`hero-pharmacy.jpg`, `trust-pharmacist.jpg`, `health-essentials.jpg`, `editorial-wellness.jpg`).
  - **Failed (`HTTP 503 UNAVAILABLE`):** 8 attempts failed due to server capacity limits (`No capacity available for model gemini-nano-banana-3`), especially when invoked in parallel batches.
- **Planned Approach for Implementation (Once Authorized):**
  1. **Primary:** Generate neutral, unbranded studio product photos **sequentially (1–2 at a time)** into `public/images/products/` to minimize 503 contention, prioritizing **Paracetamol 650 mg** first.
  2. **Fallback (if `gemini-nano-banana-3` remains 503-unavailable):** Create clean, original, neutral vector/SVG studio illustrations (warm ivory `#F7F5EF`, stone `#E9E5DB`, forest green `#174C3C` accents—zero brand impersonation) or source verified CC0/Pexels local assets with documented URLs and licences.
  3. **Rule:** Never claim an asset is generated or licensed until verified on disk via `ls` and visual inspection (`read_file`).

---

## 2. Final 12-Product Image Plan (`public/images/products/`)

All 12 entries below are **neutral illustrative demo artwork** (not genuine manufacturer packaging) on warm ivory/stone studio surfaces, `16:10` / `4:3` friendly framing, zero text/logos/watermarks.

| # | Product Name & Slug | Category & Form | Visual Subject & Studio Description | Intended Filename | Status / Uncertainty |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Paracetamol Tablets IP 650 mg**<br>`paracetamol-tablets-ip-650-mg` *(Priority 1)* | `medicines`<br>Oral Tablet (Strip of 15) | Overhead/3-quarter studio shot of two neutral silver-foil blister strips of plain white oval tablets beside an unbranded matte white carton on warm ivory linen (`#F7F5EF`). Zero thermometers, devices, or brand text. | `/images/products/paracetamol-650-blister.jpg` | Illustrative demo artwork |
| **2** | **Azithromycin Tablets IP 500 mg**<br>`azithromycin-tablets-ip-500-mg` | `medicines`<br>Film-Coated Tablet (Strip of 5) | Clean studio shot of a single 5-tablet aluminium/PVC blister strip of white film-coated tablets next to an unbranded cream carton on warm stone (`#E9E5DB`). | `/images/products/azithromycin-500-strip.jpg` | Illustrative demo artwork |
| **3** | **Cholecalciferol Softgel 60,000 IU**<br>`cholecalciferol-softgel-60000-iu` | `vitamins`<br>Soft Gelatin Capsule (Box of 4) | Studio shot of translucent golden-amber softgel capsules in a clear 4-count blister next to a minimal unbranded amber glass jar on warm ivory (`#F7F5EF`). | `/images/products/vitd3-softgel-60k.jpg` | Illustrative demo artwork |
| **4** | **WHO-Formula Oral Rehydration Salts**<br>`who-formula-oral-rehydration-salts` | `wellness`<br>Oral Powder (Pack of 5 sachets) | Studio arrangement of plain matte white/sage foil electrolyte sachets beside a clear glass of water on warm stone (`#E9E5DB`). | `/images/products/ors-sachets.jpg` | Illustrative demo artwork |
| **5** | **Flexible-Tip Digital Thermometer**<br>`flexible-tip-digital-thermometer` | `medical-devices`<br>Diagnostic Device | Dedicated studio shot of a single white-and-slate flexible-tip clinical digital thermometer with its clear protective case on warm ivory (`#F7F5EF`), blank/neutral LCD. | `/images/products/digital-thermometer.jpg` | Illustrative demo artwork |
| **6** | **Automatic Upper-Arm BP Monitor**<br>`automatic-upper-arm-bp-monitor` | `medical-devices`<br>Diagnostic Device + Cuff | Studio shot of a clean white tabletop oscillometric blood-pressure monitor with a neatly coiled grey upper-arm cuff on warm stone (`#E9E5DB`). | `/images/products/upper-arm-bp-monitor.jpg` | Illustrative demo artwork |
| **7** | **Fragrance-Free Barrier Repair Lotion**<br>`fragrance-free-barrier-repair-lotion` | `skincare`<br>Topical Lotion (200 ml Pump) | Studio shot of an unbranded matte cream 200 ml pump bottle on warm ivory linen (`#F7F5EF`) with soft natural window shadow. | `/images/products/barrier-repair-lotion.jpg` | Illustrative demo artwork |
| **8** | **Tear-Free Mild Baby Cleansing Wash**<br>`tear-free-mild-baby-cleansing-wash` | `baby-care`<br>Liquid Cleanser (200 ml Bottle) | Studio shot of a rounded matte ivory/sage 200 ml baby cleanser bottle beside a folded soft cotton muslin cloth on warm stone (`#E9E5DB`). | `/images/products/baby-cleansing-wash.jpg` | Illustrative demo artwork |
| **9** | **Chlorhexidine Mouthwash 0.2% w/v**<br>`chlorhexidine-mouthwash-0-2` | `personal-care`<br>Oral Rinse (150 ml Bottle) | Studio shot of a clean translucent amber/clear 150 ml rinse bottle with a measuring cap on warm ivory (`#F7F5EF`). | `/images/products/chlorhexidine-mouthwash.jpg` | Illustrative demo artwork |
| **10** | **Metformin Hydrochloride SR 500 mg**<br>`metformin-hydrochloride-sr-500-mg` | `medicines`<br>Sustained Release Tablet (Strip of 15) | Studio shot of a plain blister strip of white oblong sustained-release tablets on warm stone (`#E9E5DB`) with muted neutral lighting. | `/images/products/metformin-sr-500.jpg` | Illustrative demo artwork |
| **11** | **Vitamin B-Complex with Zinc Capsules**<br>`vitamin-b-complex-with-zinc-capsules` | `vitamins`<br>Hard Gelatin Capsule (Strip of 15) | Studio shot of a blister strip of two-tone neutral capsules next to an unbranded amber supplement bottle on warm ivory (`#F7F5EF`). | `/images/products/bcomplex-zinc-capsules.jpg` | Illustrative demo artwork |
| **12** | **Matte Broad-Spectrum Sunscreen SPF 50**<br>`matte-broad-spectrum-sunscreen-spf-50` | `skincare`<br>Topical Gel (50 g Tube) | Studio shot of a clean unbranded matte cream 50 g squeeze tube on warm stone (`#E9E5DB`) with soft daylight shadow. | `/images/products/sunscreen-spf50-tube.jpg` | Illustrative demo artwork |

---

## 3. Product Data & PDP Accuracy Findings (`src/data/demoStore.ts` & `src/app/products/[slug]/page.tsx`)

| Field | Current State | Classification | Proposed PDP Improvement (For Implementation Phase) |
| :--- | :--- | :--- | :--- |
| **Product Name & Slug** | Clean, realistic generic/form names | Illustrative Demo Data | Preserve unchanged (preserves all 12 routes). |
| **Category & Dosage Form** | Accurate for all 12 items | Illustrative Demo Data | Preserve unchanged. |
| **Pack Size** | Realistic Indian retail pack sizes | Illustrative Demo Data | Preserve unchanged. |
| **Manufacturer** | `${product.brand} India (Demo)` | **Synthetic / Demo Placeholder** | Relabel field to **`Brand / Manufacturer (Demo Placeholder)`** and display `${product.brand} (Illustrative Demo)` without implying a real Indian corporate entity. |
| **SKU / Ref** | `Ref: PHC-DEMO-*` | **Synthetic Demo ID** | Label explicitly as **`Demo Ref: PHC-DEMO-*`** so it is never mistaken for a real pharmacy SKU. |
| **Price (`priceInr`)** | `₹32` – `₹1690` | Illustrative Demo Data | Keep labelled as **`Indicative Demo MRP`** (not a binding live price). |
| **Availability** | `In stock`, `Limited stock`, `Out of stock` | Illustrative Demo State | Prefix/clarify in PDP highlights & badge tooltip/note as **`Demo Status: In stock`** (not connected to live store inventory). |
| **Batch & Expiry** | `"Illustrative placeholder (configured per store)"` | Not Supplied | Keep as-is; honest and accurate. |
| **Image `alt` Text** | Currently `alt={product.name}` | Needs Clarification | Add `imageAlt` field to `PharmacyProduct` describing the **visible studio subject** as illustrative (e.g., `"Illustrative studio photo of generic 650 mg tablet blister strips"`). |

---

## 4. Human Approvals / Missing Information Required

1. **Image Generation vs. Fallback Approval:** Confirm approval to run sequential `image-generator` calls (and fall back to clean neutral SVG packaging artwork for any item hit by `503` capacity limits).
2. **Real Client Data:** Real pharmacy licence numbers, verified manufacturer names, live stock quantities, batch/expiry dates, and real store photos are intentionally **not** supplied in V1.4 demo and must be provided by each client pharmacy during handover.
