# Security & Data Ownership

**Date:** 2026-12-23  
**Scope:** Application security, import safety, secret hygiene, and client data ownership.

---

## 1. Security Controls

| Threat / Risk | Control in PharmaCo | Verification Tool |
| :--- | :--- | :--- |
| **Secret Leakage** (DB URLs, session secrets) | `.env.local` gitignored; `.env.example` template only; pre-commit secret scan | `gitleaks` v8.30.1 |
| **Vulnerable Dependencies** (e.g., `xlsx` CVEs) | Exclude `xlsx`; use `exceljs` + `papaparse`; scan lockfile before release | `trivy` v0.76.1 + `pnpm audit` |
| **CSV / Excel Formula Injection** | Strip or prefix leading `=`, `+`, `-`, `@`, `\t`, `\r` on import and export | Unit tests (Vitest) |
| **Malicious / Oversized File Upload** | Enforce `<= 5 MB` file size, MIME/extension check, and row cap (e.g., 15,000 rows) | Unit + API tests |
| **Admin Auth Brute Force** | Strong password hashing (`scrypt`/`Argon2`), `HttpOnly; SameSite=Lax; Secure` cookies, basic rate limiting on `/api/auth/login` | Playwright + security review |
| **XSS / Injection** | React automatic escaping, Drizzle parameterized queries, strict Zod input validation | `ecc:security-reviewer` |
| **Unauthorized Data Exposure** | Public site exposes **only** mandatory business disclosures (no admin emails, no password hashes, no internal logs) | E2E & API tests |

## 2. Data Ownership & Privacy

- **Zero Central Data Silo:** PharmaCo does not collect or store client pharmacy data in a central vendor database.
- **Minimal Personal Data:** Only business/regulatory disclosures explicitly provided by the pharmacy owner (such as pharmacist name, UPPC registration number, and photo) are published.
- **One-Click Data Portability:** Admin panel includes **Export Stock (CSV / JSON)** and **Export Profile (JSON)** so the client can leave or migrate at any time without friction.
