# Retail vs. Hospital Pharmacy Requirements

**Date:** 2026-12-23  
**Basis:** Business requirements + secondary reporting on UPFSDA Circular `FSDA/OC/2026-27/3208`

---

## 1. Side-by-Side Comparison

| Capability / Disclosure | Retail Pharmacy Mode | Hospital Pharmacy Mode |
| :--- | :--- | :--- |
| **Target Customer** | Standalone medical stores, chemists, Jan Aushadhi Kendras | Hospital-attached & in-patient (IPD/OPD) pharmacies |
| **Public Access** | Login-free, mobile-first public webpage | Login-free, mobile-first public webpage |
| **Licence & Store Info** | Firm name, premises address, Form 20/21 (and 20B/21B if applicable), validity dates | Same + parent hospital name & department/counter details |
| **Pharmacist Info** | Name, qualification, UPPC reg no., photo, duty hours | Same (supports multiple shift pharmacists) |
| **Stock Table Columns** | Medicine/Brand Name, Generic/Salt (optional/recommended), Pack/Unit, Availability (In Stock / Low / Out of Stock), MRP | Manufacturer, Brand Name, Generic Salt/Molecule, **PTR**, **PTC**, **MRP**, Availability |
| **Update Frequency** | At least once every 7 days (visible timestamp + overdue warning in admin) | Frequent / weekly or per-procurement batch (visible timestamp) |
| **Counter QR Code** | Printable A4/A5 standee PDF with store name, URL, QR code | Printable standee PDF for IPD & OPD billing counters |
| **Admin Complexity** | Simple: profile edit + CSV/XLSX upload (or static rebuild) | Full: profile + multi-pharmacist + CSV/XLSX import with PTR/PTC validation + inline edit |
| **Recommended Architecture** | **Tier A (Static-First)** or Tier B if frequent edits desired | **Tier B (Database-Backed)** |

## 2. Design Implication for PharmaCo Master Template

Instead of building two separate codebases, PharmaCo will use **one master template** driven by a `pharmacyType: "retail" | "hospital"` configuration flag:
- In `retail` mode, PTR/PTC columns are hidden by default (can be toggled on if needed).
- In `hospital` mode, Manufacturer, Generic Name, PTR, PTC, and MRP columns are enabled and validated during CSV/XLSX import.
- Both modes share the same bilingual (EN/HI) UI, QR standee generator, licence/pharmacist cards, and last-updated badge.
