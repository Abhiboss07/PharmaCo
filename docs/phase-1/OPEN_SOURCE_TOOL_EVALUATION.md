# Open-Source Tool & Repository Evaluation

**Date:** 2026-12-23  
**Budget:** ₹0  
**Evaluation Criteria:** License, maintenance, security/CVEs, free-tier limits, and duplication with existing ecosystem tools.

---

## 1. Core Application & Library Evaluation

| Category | Candidate | License | Maintenance & Activity | Security & Free-Tier Notes | Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, TypeScript)** | MIT | Active (Vercel, ~125k+ stars) | Supports both `output: 'export'` (static Tier A) and SSR/Server Actions (Tier B). | **Adopt** |
| **Styling & UI** | **Tailwind CSS + shadcn/ui** | MIT | Active (`shadcn-ui/ui` ~131k+ stars) | Copy-paste Radix + Tailwind primitives; zero runtime lock-in; accessible. | **Adopt** |
| **i18n (EN/HI)** | **next-intl** | MIT | Active (`amannn/next-intl` ~4.4k+ stars) | Native Next.js App Router support, ICU formatting, static & server rendering. | **Adopt** |
| **CSV Import** | **Papa Parse (`papaparse`)** | MIT | Active on npm | Small surface area, fast streaming CSV parsing. Sanitize cells against CSV formula injection (`=`, `+`, `-`, `@`). | **Adopt** |
| **XLSX Import** | **ExcelJS (`exceljs`)** | MIT | Active on npm | Actively patched on npm. Enforce strict file size (e.g., <= 5 MB) and row limits to prevent XML/ZIP memory DoS. | **Adopt** |
| **XLSX (Rejected)** | **SheetJS (`xlsx` on npm)** | Apache-2.0 (legacy npm) | **Stalled on npm at v0.18.5** | Unpatched high-severity CVEs on npm (`CVE-2023-30533` Prototype Pollution, `CVE-2024-22363` ReDoS). | **Reject** |
| **QR Code** | **qrcode** (`node-qrcode`) | MIT | Mature, stable | Generates SVG/PNG data URLs server-side or client-side with zero external API calls. | **Adopt** |
| **PDF Standee** | **pdf-lib** | MIT | Stable (~3.5k+ stars) | Programmatic A4/A5 QR standee & error-report PDFs in pure JS/TS; no headless Chrome needed at runtime. | **Adopt** |
| **Testing** | **Vitest + `@playwright/test`** | MIT / Apache-2.0 | Active | Unit/validation tests (Vitest) + E2E/mobile viewport tests (Playwright). Reuses Playwright MCP workflow. | **Adopt (Phase 2)** |
| **Security & Lint** | **Gitleaks + Trivy + ESLint** | MIT / Apache-2.0 | Active | Gitleaks v8.30.1 & Trivy v0.76.1 already installed locally. Zero new install needed. | **Reuse existing** |

---

## 2. Hosting & Database Free-Tier Evaluation

### Hosting Comparison
| Platform | Free Tier Limits | Commercial Client Use Allowed? | Verdict |
| :--- | :--- | :--- | :--- |
| **Vercel Hobby** | 100 GB bandwidth, 1M CDN reqs, 1M function invocations, 4 CPU-hrs/mo, 1 GB Blob | **No** — strictly personal/non-commercial use per Vercel Terms | **Use for PharmaCo Public Demo only** |
| **Cloudflare Pages** | Unlimited static bandwidth, 500 builds/mo (Free plan) | Static sites widely used; verify client account ownership | **Evaluate for client Tier A static sites** |
| **GitHub Pages** | 100 GB/mo soft limit, static HTML/CSS/JS only | Public/client-owned repos | **Viable for Tier A static sites** |

### Database Comparison (for Tier B Hospital / Dynamic Clients)
| Database | Free Tier Storage | Project Limit | Inactivity Behaviour | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| **Supabase** | 500 MB / project | 2 active projects | **Pauses after 7 days** of inactivity (requires manual dashboard un-pause) | **Avoid** for low-traffic retail/hospital sites |
| **Neon (Postgres)** | 1 GB / project (20 GB pool) | Up to 100 projects | Scales to zero after 5 min; **never permanently pauses**; wakes on request | **Recommended (Tier B)** under client-owned account |
| **Turso (libSQL)** | ~500 MB total pool | Up to 100 databases | Always ready; no inactivity pause | **Alternative (Tier B)** |
| **Auth** | **Auth.js (NextAuth v5) / Lucia-style PBKDF2-HMAC / Neon Auth** | MIT / Free | Self-contained credentials in client DB avoid third-party SaaS lock-in | **Adopt simple, self-contained per-client auth** |
