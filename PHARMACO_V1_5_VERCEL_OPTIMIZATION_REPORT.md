# PharmaCo V1.5 — Vercel Optimization Report

**Date:** 2026-12-24  
**Framework:** Next.js `16.5.3` (App Router, Turbopack)  
**Package Manager:** `npm` (`package-lock.json`)  
**Node.js Requirement:** `>=20.9.0` (added `engines.node` in `package.json`)

---

## 1. Framework & Build Audit
- **App Router & Static Prerendering:** `npm run build` produces **26/26** static/partial-prerendered routes (`/`, `/medicines`, `/categories`, `/about`, `/contact`, `/privacy`, `/terms`, `/upload-prescription`, `/robots.txt`, `/sitemap.xml`, and all 12 `/products/[slug]` paths).
- **Bundle & Script Hygiene:** Zero third-party analytics/ad scripts; `next/font/google` self-hosts all 4 font families (`Plus Jakarta Sans`, `Caveat`, `Noto Sans Devanagari`, `IBM Plex Mono`).
- **No Unnecessary `vercel.json`:** Standard Next.js App Router detection on Vercel handles routing, caching, and headers cleanly without custom rewrites.

## 2. Image Optimization for Vercel
- Updated `next.config.ts` to enable `images: { formats: ["image/avif", "image/webp"] }`.
- All 16 local `.jpg` photographs (`6.5M` in `public/images/products/` + `2.6M` in `public/images/`) remain unchanged in source quality and are automatically transcoded to AVIF/WebP with responsive `sizes` by Vercel's Image Optimization CDN.
- `priority` is set on above-the-fold hero/PDP images; below-the-fold editorial images lazy-load cleanly.

## 3. Verification After Optimization
- `npx tsc --noEmit`: Passed (`0` errors).
- `npm run lint`: Passed (`0` errors).
- `npm run build`: Passed (`26/26` routes compiled in `601ms`).
