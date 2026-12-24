# PharmaCo V1.5 — Vercel Deployment Report

**Date:** 2026-12-24  
**Vercel Account / Team:** `abhicps19-9536` / `abhishek-yadav-s-projects-2e9f191c` (`Hobby` plan)  
**Vercel Project:** `pharmaco` (`prj_qpO5HnAg0etbIaSZCxrpgoSuv61H`)  
**Vercel CLI Version:** `69.10.0`  
**Git Commit:** `037c8197314575c45d0af7a7f763375bc6b6b554` (`main`, connected to `https://github.com/Abhiboss07/PharmaCo`)

---

## 1. Deployment Details & Environment Distinction
- **Command Run:** `npx -y vercel@latest deploy --yes --archive=tgz` *(used `--archive=tgz` after standard multi-file `POST /v2/files` upload hit `fetch failed` timeouts)*
- **Deployment ID:** `dpl_BjSABoAryoaUvRJ567ZcWM1ozx9V`
- **Deployment URL:** `https://pharmaco-k47b9h3qw-abhishek-yadav-s-projects-2e9f191c.vercel.app`
- **Inspect URL:** `https://vercel.com/abhishek-yadav-s-projects-2e9f191c/pharmaco/BjSABoAryoaUvRJ567ZcWM1ozx9V`
- **Assigned Aliases:**
  - `https://pharmaco-ruby.vercel.app`
  - `https://pharmaco-abhishek-yadav-s-projects-2e9f191c.vercel.app`
- **Actual Target / Environment (`vercel inspect` & `vercel ls`):**
  - `target: production` / `Production (Current)` (`● Ready`, build duration `28s`, post-build `19s`).
  - **Why:** Although `vercel deploy` was invoked **without** `--prod` (intending a preview deployment), Vercel automatically assigns a brand-new project's **first** deployment as `Production (Current)` and attaches its default `.vercel.app` production aliases.
  - **Preview vs. Explicit Promotion:** No separate preview-only deployment exists yet, and explicit `vercel --prod` promotion was **not** executed. Subsequent `vercel deploy` runs without `--prod` will create isolated `Preview` deployments.
  - No custom domain or DNS changes were made.

## 2. Live Route & Playwright QA Results (`https://pharmaco-ruby.vercel.app`)
- **HTTP Status (`curl`):** All **22/22** routes returned `HTTP 200`:
  - Core & SEO: `/`, `/medicines`, `/categories`, `/upload-prescription`, `/about`, `/contact`, `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`
  - All 12 PDPs: `/products/paracetamol-tablets-ip-650-mg` through `/products/matte-broad-spectrum-sunscreen-spf-50`
- **Invalid Slug (`404`):** `/products/invalid-slug-check` returned `HTTP 404` (`Product Not Found | PharmaCo Public Demo`).
- **Image Loading & Overflow (Playwright):**
  - `/` (after scroll): `totalImages: 22`, `brokenCount: 0`, `overflow1440: false`
  - `/medicines`: `totalImages: 14`, `brokenCount: 0`, `overflow1440: false`
  - `/products/paracetamol-tablets-ip-650-mg`: `overflow375: false`, `0` console errors.
- **Screenshots Captured & Inspected:**
  - `/home/abhiboss/.gemini/antigravity/brain/a5817cb0-0930-4660-9469-9bdc521cea6c/live_vercel_home_1440.png`
  - `/home/abhiboss/.gemini/antigravity/brain/a5817cb0-0930-4660-9469-9bdc521cea6c/live_vercel_medicines_1440.png`
  - `/home/abhiboss/.gemini/antigravity/brain/a5817cb0-0930-4660-9469-9bdc521cea6c/live_vercel_pdp_paracetamol.png`
  - `/home/abhiboss/.gemini/antigravity/brain/a5817cb0-0930-4660-9469-9bdc521cea6c/live_vercel_pdp_375.png`

## 3. Plan Suitability & Remaining Limitations
- **Vercel Hobby Plan:** Suitable for this **non-commercial public demonstration** (`pharmaco-ruby.vercel.app`). **Not** suitable for paid commercial client pharmacy hosting; commercial clients must deploy under their own Vercel Pro or commercial-eligible hosting accounts.
- **Performance Audit Limitation:** Lighthouse CLI was not run in this environment; no Lighthouse scores are claimed.
- **Demo Scope:** Frontend-only demo (no real backend, database, order submission, or prescription storage).
