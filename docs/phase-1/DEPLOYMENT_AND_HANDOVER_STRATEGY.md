# Deployment & Client Handover Strategy

**Date:** 2026-12-23  
**Budget:** ₹0 for initial PharmaCo public demo

---

## 1. Two-Track Hosting Strategy

### Track 1: PharmaCo Public Demonstration Site
- **Host:** **Vercel Hobby Plan** (₹0, non-commercial demo).
- **Database (if demoing Tier B Admin):** **Neon Free Tier** (1 GB, ₹0) seeded with **fictional demo pharmacies** (one Retail Demo, one Hospital Demo in Jaunpur—clearly labeled as demonstration data).
- **Purpose:** Prospective clients can scan a demo QR code, switch English/Hindi, search sample stock, and preview the admin CSV/XLSX import flow.

### Track 2: Independent Client Deployments
Because Vercel Hobby prohibits commercial client hosting:
- **Option A (Tier A Static Retail Clients):** Deploy under the **client's own** Cloudflare Pages or GitHub Pages free account (static export from Next.js), or client's Vercel Pro account if they already have one.
- **Option B (Tier B Hospital / Dynamic Clients):** Deploy under the **client's own** hosting + **client's own** Neon Postgres free-tier project (or client's VPS/Docker host).

## 2. Client Handover Checklist

Every client handover package includes:
1. **Source Code Repository:** Transferred GitHub repository (or clean `.zip` archive) with `README.md`.
2. **Credentials & Ownership:** Client-owned hosting account, Neon DB (if Tier B), and initial admin password (with forced/recommended change on first login).
3. **Counter QR Standee:** Ready-to-print A4 & A5 PDF containing the live URL, scannable QR code, store name, and UPFSDA disclosure header.
4. **Operations Guide (EN/HI):** 1-page visual guide showing how to export CSV/XLSX from Marg/Vyapar/Excel, upload it, check the error report, and verify the 7-day "Last Updated" badge.
5. **Data Export:** Verified backup snapshot (`profile.json` + `stock.csv`).
6. **Optional Maintenance:** Explicitly documented as optional; client has full control with zero lock-in.
