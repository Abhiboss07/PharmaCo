# PharmaCo — Business Requirements

**Date:** 2026-12-23  
**Project:** PharmaCo  
**Budget Constraint:** ₹0 initial spend

---

## 1. Product Vision & Business Model

PharmaCo is a **reusable, configurable pharmacy website product** tailored for retail pharmacies and hospital-attached pharmacies in Uttar Pradesh, starting with **Jaunpur district**.

Unlike recurring-rent SaaS portals, PharmaCo follows a **template-to-client handover model**:
1. **Master Template:** Build one high-quality, maintainable master codebase.
2. **Public Demonstration Site:** Deploy a public demo showcasing both Retail and Hospital modes in English and Hindi.
3. **Client Customisation:** Configure branding, theme, store profile, licences, pharmacist credentials, and stock data per client.
4. **Independent Ownership:** Each client receives an **independent deployment** and its **own admin panel** (where DB-backed).
5. **Full Handover:** Deliver source code, credentials, documentation, and deployment handover per client agreement.
6. **Optional Maintenance:** Ongoing support is optional, not mandatory.

## 2. Core Functional Requirements

| ID | Requirement | Retail Mode | Hospital Mode | Priority |
| :--- | :--- | :---: | :---: | :---: |
| **BR-01** | Public, login-free storefront & disclosure view | Yes | Yes | Must |
| **BR-02** | Pharmacy profile (name, address, timings, contact) | Yes | Yes | Must |
| **BR-03** | Drug licence disclosures (Form 20/21/20B/21B, validity) | Yes | Yes | Must |
| **BR-04** | Registered pharmacist details (name, UPPC reg no., photo, timings) | Yes | Yes | Must |
| **BR-05** | Medicine stock search & availability listing | Yes | Yes | Must |
| **BR-06** | Hospital pricing disclosures (Manufacturer, Brand, Generic, PTR, PTC, MRP) | Optional | Yes | Must (Hospital) |
| **BR-07** | Visible "Last Updated" timestamp & 7-day freshness indicator | Yes | Yes | Must |
| **BR-08** | Bilingual UI (English + Hindi) | Yes | Yes | Must |
| **BR-09** | Scannable QR code & printable counter standee PDF | Yes | Yes | Must |
| **BR-10** | Client-specific Admin Panel (authenticated) | Mode-dependent | Yes | Must |
| **BR-11** | CSV/XLSX stock import with row-level validation & error report | Yes | Yes | Must |
| **BR-12** | Full data export (CSV/JSON) & clean client handover | Yes | Yes | Must |

## 3. Non-Functional & Compliance Guardrails

- **No Compliance Guarantee:** PharmaCo must **never** claim government certification or guaranteed regulatory compliance. Disclaimers must state that the pharmacy owner is responsible for data accuracy and verifying requirements with UPFSDA / District Drug Inspector.
- **Mobile-First & Low-Bandwidth:** Most customers and inspectors scan the counter QR code on mid/low-tier Android phones over 4G/3G. Pages must load fast with minimal JS payload.
- **Zero Lock-In:** No central proprietary database holding all clients' data. Every client owns their repo, database (if used), and exported data.
- **₹0 Initial Infrastructure:** Demo and tooling must operate at ₹0 without paid trials or subscriptions.
