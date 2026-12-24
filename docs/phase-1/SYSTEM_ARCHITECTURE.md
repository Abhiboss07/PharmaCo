# System Architecture — PharmaCo Master Template

**Date:** 2026-12-23  
**Architecture Principle:** One reusable master template, independent per-client deployments, **no central multi-tenant SaaS**.

---

## 1. Dual-Mode Deployment Model (Static-First vs. Database-Backed)

| Dimension | Tier A: Static-First (Retail Default) | Tier B: Database-Backed (Hospital / Active Admin) |
| :--- | :--- | :--- |
| **Best For** | Small retail medical stores updating stock weekly via Marg/Vyapar/Excel | Hospital pharmacies (PTR/PTC/MRP) & stores wanting in-browser admin edits |
| **Data Source** | Validated `config/pharmacy.json` + `data/stock.json` committed to client repo | Client-dedicated **Neon Postgres** (via Drizzle ORM) |
| **Admin Panel** | Local/offline CSV-to-JSON validator script or optional Git-backed PR; zero runtime auth surface | Built-in `/admin` route protected by per-client session auth |
| **Runtime Cost & Risk** | ₹0; zero cold starts, zero DB pause, virtually zero attack surface | ₹0 on client's Neon free tier (1 GB, no permanent pause); requires env secrets |
| **Handover Simplicity** | Static files + repo + QR PDF | Repo + Neon DB ownership transfer + admin credentials + CSV/JSON export |

## 2. Logical Architecture

```text
+-------------------------------------------------------------------+
|                   PHARMACO MASTER TEMPLATE                        |
|  (Next.js App Router + TypeScript + Tailwind + shadcn + next-intl)|
+-------------------------------------------------------------------+
         |                                      |
         v                                      v
+------------------------+          +-------------------------------+
|   PUBLIC STOREFRONT    |          |   CLIENT ADMIN PANEL (Tier B) |
|  (Login-Free, EN / HI) |          |  (/admin - Auth Protected)    |
|  - Store & Licences    |          |  - Profile & Pharmacist Edit  |
|  - Pharmacist Card     |          |  - CSV / XLSX Stock Import    |
|  - Stock Search Table  |          |  - Row Validation & Error Rpt |
|  - PTR/PTC (Hospital)  |          |  - 7-Day Freshness Alert      |
|  - Last Updated Badge  |          |  - Standee QR PDF Generator   |
|  - Counter QR View     |          |  - Full CSV / JSON Export     |
+------------------------+          +-------------------------------+
         |                                      |
         +------------------+-------------------+
                            |
                            v
              +---------------------------+
              |  DATA ADAPTER INTERFACE   |
              +---------------------------+
                 /                     \
                v                       v
   +--------------------+     +--------------------+
   | Static JSON Adapter|     | Neon Postgres      |
   | (Tier A - Retail)  |     | Adapter (Tier B)   |
   +--------------------+     +--------------------+
```

## 3. Core Modules & Data Model

### Configuration & Branding (`pharmacy_profile`)
- `pharmacyType`: `"retail" | "hospital"`
- `theme`: primary color, accent color, logo URL
- `locales`: `["en", "hi"]`
- `storeName`, `hospitalName` (nullable), `address`, `phone`, `timings`, `lastUpdatedAt`
- `licences`: array of `{ formType: "Form 20" | "Form 21" | "Form 20B" | "Form 21B", number, validUpto }`
- `pharmacists`: array of `{ name, qualification, uppcRegNumber, photoUrl, dutyTimings }`

### Stock Item (`stock_items`)
- `brandName` (required)
- `genericName` (required for Hospital, recommended for Retail)
- `manufacturer` (required for Hospital)
- `packSize` / `unit`
- `availability`: `"in_stock" | "low_stock" | "out_of_stock"`
- `mrp` (numeric, >= 0)
- `ptr` (nullable; required for Hospital mode)
- `ptc` (nullable; required for Hospital mode)
- `updatedAt`

### CSV / XLSX Import Pipeline
1. **Upload:** Accept `.csv` (Papa Parse) or `.xlsx` (ExcelJS), max 5 MB.
2. **Column Mapping:** Auto-detect common headers (Marg/Vyapar/standard template) + manual dropdown override.
3. **Row Validation (Zod):** Check required fields, non-negative prices, sanitize leading `=`, `+`, `-`, `@` (prevent CSV formula injection).
4. **Preview & Error Report:** Show valid row count vs. error rows with line numbers; allow downloading a CSV of rejected rows.
5. **Atomic Replace / Upsert:** Commit validated rows in a single DB transaction and update `lastUpdatedAt`.
