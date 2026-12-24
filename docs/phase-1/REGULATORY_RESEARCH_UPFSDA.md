# Regulatory Research — UPFSDA Pharmacy Website Mandate

**Date:** 2026-12-23  
**Reported Order Reference:** `FSDA/OC/2026-27/3208`  
**Jurisdiction:** Uttar Pradesh (Food Safety and Drug Administration — UPFSDA)

> [!IMPORTANT]
> **Legal Disclaimer:** This document summarizes publicly available secondary reporting and technical portal checks conducted on `2026-12-23`. Secondary news articles and vendor blogs are **not** legal authority. PharmaCo does not provide government certification or guarantee regulatory compliance.

---

## 1. Official Source Verification Attempt

| Source Checked | Method | Observed Result (`2026-12-23`) | Classification |
| :--- | :--- | :--- | :--- |
| `https://fsdaup.gov.in` | `curl -sI -L` + web search | Returned `HTTP/2 404` (`access-control-allow-origin: http://14.143.90.234/fsdaphaseII/`). No indexed PDF circular found. | **Unverified directly** |
| `https://upfsda.org` | `curl -sI` + web search | Returned `HTTP/2 200` (SUDHAA licensing portal). Public circular `3208` PDF not indexed in search results. | **Portal active; circular PDF not found** |
| `up.gov.in` / `information.up.gov.in` | Targeted `search_web` | No direct official PDF/press release returned for `FSDA/OC/2026-27/3208`. | **Unverified directly** |

---

## 2. Findings Classified by Evidence Level

### A. Officially Verified
- **UPFSDA Licensing Portal (`upfsda.org`):** Active (`HTTP/2 200` on `2026-12-23`), handles Form 20/21 (retail) and Form 20B/21B (wholesale) drug licences and third-party verification in Uttar Pradesh.

### B. Supported by Secondary Reporting
Multiple independent news and industry sources (including *Pharmabiz*, *Indian Express*, *Medical Dialogues*, *Vyapar*, *Marg ERP*, *MocDoc*, *Papa System*, *SidhaHisab*) consistently report the following for **Circular No. `FSDA/OC/2026-27/3208`** (reportedly issued Oct 1, 2026; effective Nov 1, 2026; Commissioner Dr. Roshan Jacob; applicable across all 75 UP districts):

| Topic | Reported Requirement | Secondary Sources |
| :--- | :--- | :--- |
| **Public Access** | Login-free, OTP-free publicly accessible webpage for patients and Drug Inspectors. | Pharmabiz, Papa System, Vyapar |
| **Retail Pharmacy** | Store name, licensed premises address, valid drug licence numbers (Form 20, 21, 20B, 21B) & validity dates. | Papa System, SidhaHisab, Marg |
| **Pharmacist Disclosure** | Appointed registered pharmacist's full name, qualification, UP Pharmacy Council (UPPC) registration number, duty timings, and clear photograph. | Vyapar, Papa System, VantixBS |
| **Medicine Stock** | Available medicine stock list published online, updated **at least once every 7 days**, with a visible last-updated timestamp. | Papa System, Vyapar, SidhaHisab |
| **Hospital Pharmacy** | Additional pricing transparency for hospital-attached / in-patient pharmacies: Manufacturer name, Brand name, Generic salt/molecule, **PTR**, **PTC**, and **MRP**. | Pharmabiz, Indian Express, MocDoc, Vyapar |
| **Website QR Code** | Printed standee/sticker displaying the website URL and scannable **QR code** at the billing/cash counter. | Instamg, Papa System, UdyogBill |
| **Enforcement** | Inspections by Regional Drug Inspectors and Assistant Commissioners (Drugs); reported 7-day show-cause notices and potential licence suspension proceedings for non-compliance. | Pharmabiz, Medical Dialogues, Papa System |

### C. Unverified / Conflicting Details in Secondary Reporting
1. **Exact Definition of `PTC`:** Some sources (*Vyapar*, *Orpinsai*) define PTC as **Price to Consumer** (patient selling price), while one summary (*Pharmabiz*/*Papa System* snippet) phrased it as **Purchase Trade Cost**. The exact column definition in the circular must be confirmed from the original text.
2. **Exact Stock Fields for Retail vs. Hospital:** Whether retail stores only need medicine name + availability status (In Stock / Out of Stock) or also batch/MRP/quantity is inconsistently described across vendor blogs.
3. **Update Frequency Proof:** Whether a static page rebuilt weekly satisfies "at least once every 7 days" or if an audit trail is expected.

### D. Requires Clarification from UPFSDA / District Authorities
Before finalizing PharmaCo's default compliance templates for Jaunpur clients, obtain clarification from the **Jaunpur District Drug Inspector** or **Assistant Commissioner (Drugs)**:
1. Certified copy / PDF of Circular `FSDA/OC/2026-27/3208` and any subsequent amendments.
2. Exact mandatory columns for Retail stock vs. Hospital in-patient stock.
3. Official definition of PTR and PTC in the circular's annexure.
4. Whether Jan Aushadhi Kendras or wholesale-only (20B/21B) stores have separate exemptions.

---

## 3. Sources Accessed (`2026-12-23`)
- `https://upfsda.org` (Direct HTTP check: `HTTP/2 200`)
- `https://fsdaup.gov.in` (Direct HTTP check: `HTTP/2 404`)
- Secondary reporting via Google Search grounding: `pharmabiz.com`, `indianexpress.com`, `medicaldialogues.in`, `margcompusoft.com`, `vyaparapp.in`, `mocdoc.com`, `papasystem.in`, `sidhahisab.com`, `orpinsai.com`, `udyogbill.com`.
