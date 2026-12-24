# Jaunpur District Market Research

**Date:** 2026-12-23  
**Target Geography:** Jaunpur District, Uttar Pradesh, India  
**Ethics & Compliance:** No businesses contacted; no bulk messaging; no personal data collected; no Google Maps scraping.

---

## 1. Market Overview & Healthcare Nodes

Jaunpur is a high-population district in eastern Uttar Pradesh with a growing mix of public teaching hospitals, district hospitals, private multi-specialty nursing homes, and dense retail chemist markets.

### Key Healthcare Institutions (Verified via Public Directories)
- **Medical College:** Uma Nath Singh Autonomous State Medical College (ASMC), Siddiqpur, Shahganj Road, Jaunpur (affiliated with ABVMU, NMC-recognized).
- **Government Hospitals:** Amar Saheed Umanath Singh District Hospital (Sadar Hospital, Khasanpur), District Women Hospital, Government Female Hospital (Shahganj), Trauma Centre Hauj Sirkoni, and block-level CHCs/PHCs (e.g., Badlapur, Kerakat, Dobhi, Sujanganj, Mungra Badshahpur).
- **Private Hospitals & Nursing Homes:** Concentrated around Olandganj, Line Bazar, Naiganj, and major roads—including Ashirwad Hospital, Lilavati Multispeciality Hospital, Radiant Hospital, Shree Ram Hospital, Isha Hospital, Sinha's Multispeciality Hospital, Siddharth Hospital, and Dhiraji Hospital. Many operate 24/7 in-house pharmacies.

### Retail Pharmacy Clusters & Channels
- **Urban & Tehsil Clusters:** High concentration around **Olandganj, Kutchery Road, Station Road**, and tehsil hubs (**Shahganj, Machhali Shahar, Mariyahu, Badlapur**).
- **Jan Aushadhi Kendras:** Public PMBJP directories list **~39 active Jan Aushadhi Kendras** across Jaunpur district.

### OpenStreetMap Overpass API Check (`2026-12-23`)
- An Overpass API query for `amenity=pharmacy` and `amenity=hospital` in Jaunpur returned `HTTP 502 Bad Gateway` (transient Overpass server overload). OSM data remains a permitted, free open-data source to retry in future market mapping without violating Google Maps ToS.

## 2. Potential Customer Requirements

1. **Zero-Friction Setup:** Chemists are busy shopkeepers; they want to send their licence photo, pharmacist photo, and a Marg/Vyapar/Excel stock export—and get a live QR-ready website quickly.
2. **Hindi + English Support:** Patients and local staff in Jaunpur frequently prefer Hindi labels alongside English medicine names.
3. **One-Time / Low-Cost Ownership:** Small stores resent paying ₹2,000–₹5,000 every year for a simple static page. Paying once for a client-owned site (or minimal annual renewal only if they opt in) is a strong value proposition.
4. **Printable Counter Standee:** A ready-to-print PDF with the QR code and UPFSDA disclosure header saves them a trip to a graphic designer.

## 3. Practical Barriers to Adoption

| Barrier | Impact | PharmaCo Mitigation |
| :--- | :--- | :--- |
| **Low Technical Literacy** | Store owners struggle with DNS, Git, or complex dashboards. | Simple 3-step admin (Upload CSV/XLSX -> Preview -> Publish) + optional handover walkthrough. |
| **Messy Billing Exports** | Exports from Marg, Vyapar, or local Excel sheets have inconsistent column names. | Flexible column-mapping UI + downloadable sample CSV/XLSX templates + clear row-level error reports. |
| **Fear of Recurring Lock-In** | Chemists worry about annual price hikes if they lose their site. | Client-owned code, domain/hosting, and full CSV/JSON data export. |
| **Hospital Reluctance on PTR/PTC** | Hospitals may be sensitive about exposing procurement margins. | Clear role-based admin + disclaimer that the client controls published data. |
| **Mobile-Only Operations** | Many store owners do not keep a laptop at the counter; they use Android phones. | Mobile-responsive admin panel that works cleanly on Android Chrome. |

---

## 4. Sources Accessed (`2026-12-23`)
- `asmcjaunpur.edu.in`, `jaunpur.nic.in`, `janaushadhilist.info`, `justdial.com`, `healthfrog.in`, `jaunpuriya.com` (via `search_web`).
- Overpass API (`https://overpass-api.de/api/interpreter` — returned `HTTP 502` on `2026-12-23`).
