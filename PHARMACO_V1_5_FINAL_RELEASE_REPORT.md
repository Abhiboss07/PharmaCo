# PharmaCo V1.5 — Final Release Report

**Date:** 2026-12-24  
**Repository:** `https://github.com/Abhiboss07/PharmaCo.git` (`main`)  
**Code Commit Deployed:** `037c8197314575c45d0af7a7f763375bc6b6b554`

---

## 1. GitHub & Vercel Summary
- **Vercel Project:** `pharmaco` (`prj_qpO5HnAg0etbIaSZCxrpgoSuv61H`) under `abhishek-yadav-s-projects-2e9f191c` (`Hobby` plan).
- **Deployment ID:** `dpl_BjSABoAryoaUvRJ567ZcWM1ozx9V`
- **Deployment URL:** `https://pharmaco-k47b9h3qw-abhishek-yadav-s-projects-2e9f191c.vercel.app`
- **Production Aliases Assigned:** `https://pharmaco-ruby.vercel.app`, `https://pharmaco-abhishek-yadav-s-projects-2e9f191c.vercel.app`
- **Actual Target / Environment:** `target: production` / `Production (Current)` (assigned automatically by Vercel because it was the project's first deployment; explicit `vercel --prod` was not run).

## 2. Build, Security & Live QA Results
- **TypeScript / ESLint / Build:** `tsc --noEmit` (`0` errors), `npm run lint` (`0` errors), `npm run build` (`26/26` routes).
- **Security:** `npm audit --omit=dev` (`0` vulnerabilities), `gitleaks detect --source .` (`0` leaks).
- **Live Route Availability (`https://pharmaco-ruby.vercel.app`):** All **22/22** routes returned `HTTP 200`; `/products/invalid-slug-check` returned `HTTP 404`.
- **Playwright Live QA:** `22/22` images loaded on `/` (after scroll), `14/14` loaded on `/medicines`, `overflow1440: false`, `overflow375: false`, `0` console errors.
- **Image Optimization:** Verified live `HTTP/2 200` with `content-type: image/avif` via `/_next/image`.
- **Screenshots:** `live_vercel_home_1440.png`, `live_vercel_medicines_1440.png`, `live_vercel_pdp_paracetamol.png`, `live_vercel_pdp_375.png` in `/home/abhiboss/.gemini/antigravity/brain/a5817cb0-0930-4660-9469-9bdc521cea6c/`.

## 3. Limitations & Approval Status
- **Performance Audit Limitation:** Lighthouse CLI was not run; no Lighthouse scores are claimed.
- **Hobby Plan Limitation:** Suitable for non-commercial public demonstration only; commercial client deployments require client-owned Vercel Pro or commercial-eligible hosting.
- **Remaining Work & Approval Status:** Frontend-only demo (requires backend, database, real store/pharmacist credentials, and legal review before commercial client launch). Explicit `vercel --prod` promotion remains gated on user approval.
