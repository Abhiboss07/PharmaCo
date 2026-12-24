# Tech Stack Decision

**Date:** 2026-12-23  
**Status:** Proposed for Phase 2 Approval

---

## 1. Selected Stack

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router) + TypeScript** | Industry standard, MIT, supports static export (Tier A) and full-stack Server Actions/API routes (Tier B) from one master template. |
| **UI & Styling** | **Tailwind CSS + shadcn/ui** | Fast, accessible, mobile-first components with zero runtime lock-in; easy per-client theme tokens via CSS variables. |
| **Internationalisation** | **next-intl** | Clean English (`en`) and Hindi (`hi`) routing & dictionaries with TypeScript safety. |
| **Validation** | **Zod** | Shared schema validation for pharmacy profile, licence numbers, CSV/XLSX rows, and environment config. |
| **CSV / XLSX Parsing** | **Papa Parse** (CSV) + **ExcelJS** (XLSX) | MIT-licensed, actively patched on npm; avoids SheetJS (`xlsx`) `0.18.5` unpatched CVEs. |
| **QR & PDF** | **qrcode** + **pdf-lib** | Offline/serverless generation of counter QR codes and printable A4/A5 UPFSDA standee PDFs. |
| **Database (Tier B only)** | **Neon (Serverless Postgres) + Drizzle ORM** | 1 GB free/project, never permanently pauses, standard SQL for easy `pg_dump`/CSV export handover. |
| **Auth (Tier B only)** | **Signed HTTP-only session cookie + scrypt/Argon2 password hash** (or Auth.js Credentials) | Zero external auth SaaS dependency; trivial to transfer credentials during client handover. |
| **Testing** | **Vitest** + **Playwright** | Fast unit tests for CSV/XLSX validators + real-browser E2E & mobile responsiveness checks. |
| **Security** | **Gitleaks v8.30.1 + Trivy v0.76.1** | Already installed locally; integrated into pre-commit / CI checks. |

## 2. Explicit Trade-Offs
- **No Heavy CMS or ERP:** We are not embedding a full billing POS or headless CMS (like Strapi/Payload) to keep the template lean (`ponytail` principle) and ₹0-hostable.
- **No `xlsx` Package:** Strictly excluded due to npm security advisories.
