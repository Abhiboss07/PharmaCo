# PharmaCo V1.5 — Vercel Optimization Report

**Date:** 2026-12-24  
**Framework:** Next.js `16.5.3` (App Router, Turbopack)  
**Package Manager:** `npm` (`package-lock.json`)  
**Node.js Requirement:** `>=20.9.0` (added `engines.node` in `package.json`)  
**Live Deployment Tested:** `https://pharmaco-ruby.vercel.app`

---

## 1. Framework & Build Audit
- **App Router & Static Prerendering:** `npm run build` produces **26/26** static/partial-prerendered routes (`/`, `/medicines`, `/categories`, `/about`, `/contact`, `/privacy`, `/terms`, `/upload-prescription`, `/robots.txt`, `/sitemap.xml`, and all 12 `/products/[slug]` paths).
- **Bundle & Script Hygiene:** Zero third-party analytics/ad scripts; `next/font/google` self-hosts all 4 font families (`Plus Jakarta Sans`, `Caveat`, `Noto Sans Devanagari`, `IBM Plex Mono`).
- **No Unnecessary `vercel.json`:** Standard Next.js App Router detection on Vercel handles routing, caching, and headers cleanly without custom rewrites.

## 2. Image Optimization for Vercel (Live Verified)
- Updated `next.config.ts` to enable `images: { formats: ["image/avif", "image/webp"] }`.
- Verified live on `https://pharmaco-ruby.vercel.app/_next/image?url=%2Fimages%2Fproducts%2Fparacetamol-650-blister.jpg&w=828&q=75`:
  - Response: `HTTP/2 200`, `content-type: image/avif`, `x-vercel-id: bom1::...`
- All 16 local `.jpg` photographs remain unchanged in source quality and are transcoded to AVIF/WebP with responsive `sizes` by Vercel's Image Optimization CDN.

## 3. Pre-Deployment & Live Verification Summary
- `npx tsc --noEmit`: `0` errors.
- `npm run lint`: `0` errors.
- `npm run build`: `26/26` routes compiled in `411ms`.
- `npm audit --omit=dev`: `0` vulnerabilities.
- `gitleaks detect --source .`: `0` leaks across `10` commits.
- Lighthouse CLI was not run in this environment; live performance and image delivery were verified via Vercel HTTP headers (`image/avif`) and Playwright DOM/image/overflow checks.
