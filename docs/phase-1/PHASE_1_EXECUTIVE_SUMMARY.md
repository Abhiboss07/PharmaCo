# PharmaCo — Phase 1 Executive Summary

**Date:** 2026-12-23  
**Phase:** Phase 1 — Research, Documentation & Tool Readiness  
**Budget Spent:** ₹0  
**Target Market:** Jaunpur District, Uttar Pradesh, India (Retail & Hospital Pharmacies)

---

## 1. Purpose of Phase 1

Phase 1 establishes the factual, regulatory, market, technical, and architectural foundation for **PharmaCo**—a reusable, client-owned pharmacy website product for retail medical stores and hospital-attached pharmacies in Uttar Pradesh—before any production code is written or any tools/dependencies are installed.

## 2. Key Findings Summary

| Area | Key Finding | Status / Confidence |
| :--- | :--- | :--- |
| **Existing Ecosystem** | `/home/abhiboss/AI-Development-Ecosystem` passed **76/76** health checks (`0` warnings, `0` failures). `skill-select` v6.0, `karpathy-guidelines`, `ponytail`, `using-superpowers`, `ui-ux-pro-max`, `impeccable` v4.8.0, `design-taste-frontend`, `obscura`, `scrapling` v0.4.15, `gitleaks` v8.30.1, `trivy` v0.76.1, and `gh` v2.108.0 are all active. | **Verified** |
| **UPFSDA Regulation (`FSDA/OC/2026-27/3208`)** | Secondary industry and news reports consistently describe a Nov 1, 2026 mandate for login-free public websites, licence/pharmacist disclosures, 7-day stock updates, counter QR codes, and hospital PTR/PTC columns. However, `https://fsdaup.gov.in` returned `HTTP 404` and the original government PDF was not retrievable online. | **Supported by secondary reporting**; requires official copy from District Drug Inspector |
| **Jaunpur Market** | Jaunpur has dense retail chemist clusters (Olandganj, Kutchery Road, Station Road, Shahganj, Machhali Shahar, Mariyahu, Badlapur), ~39 Jan Aushadhi Kendras, a State Medical College (ASMC Jaunpur), District Hospital, and multiple private hospitals. | **Verified via public directories** (OSM Overpass returned `502 Bad Gateway` during query) |
| **Competitors** | UP-focused compliance site providers (e.g., Papa System at ~₹1,999/yr, Healthixio, PharmaLinkUP) and billing ERPs (Marg, Vyapar, SidhaHisab, MocDoc) sell recurring SaaS/hosted wrappers. Client-owned handover is a clear differentiator. | **Verified via public pricing pages** |
| **Tech Stack & ₹0 Budget** | Next.js (App Router, TypeScript) + Tailwind CSS + shadcn/ui + `next-intl` (EN/HI) + `qrcode` + `exceljs`/`papaparse` (avoiding `xlsx` due to unpatched npm CVEs) + `pdf-lib` + Vitest/Playwright. | **Verified** |
| **Hosting & Database** | **Vercel Hobby** is ₹0 for the **public demo** but **prohibits commercial client hosting**. Client deployments must use client-owned accounts (e.g., static export on Cloudflare Pages/GitHub Pages/Vercel Pro, or Neon/Turso free tier under client ownership). | **Verified via Vercel ToS & provider docs** |

## 3. Recommended Architecture

A **Single Master Template with Dual Mode (Static-First & DB-Backed)** and **Independent Client Deployments**:
- **Tier A (Static-First Retail Mode):** For retail chemists updating stock weekly via CSV/XLSX. Zero runtime database required; compiles to static pages or lightweight JSON, eliminating database pause/cold-start risks and hosting costs.
- **Tier B (Database-Backed / Hospital Mode):** For hospital pharmacies or active stores needing in-browser admin stock edits, PTR/PTC management, audit timestamps, and CSV/XLSX import logs—using **Neon** (serverless Postgres, 1 GB/project, no permanent pause) or **Turso** (libSQL), with **zero** shared central multi-tenant database.

## 4. Phase 1 Installation Decision

**Zero new tools or packages were installed in Phase 1.** Existing ecosystem tools cover all Phase 1 needs. Phase 2 project dependencies (`next`, `tailwindcss`, `papaparse`, `exceljs`, `qrcode`, `next-intl`, `@playwright/test`, etc.) are documented for approval before scaffolding.

## 5. Immediate Next Steps (Awaiting Approval)

1. Obtain physical/official PDF of UPFSDA Circular `FSDA/OC/2026-27/3208` from Jaunpur District Drug Inspector / local chemist association to resolve field-level ambiguities (especially PTR/PTC definitions).
2. Approve the Phase 2 stack and isolated project scaffolding in `/home/abhiboss/Projects/PharmaCo`.
