# PharmaCo — Contemporary Independent Pharmacy (Public Demo V1)

**PharmaCo** is a reusable, photography-led, mobile-first pharmacy storefront demonstration built for the Indian retail pharmacy market (initial target pilot: Jaunpur, Uttar Pradesh).

> **Demo Disclaimer:** This V1 public demo uses illustrative placeholder store details, sample medicine entries, and frontend-only interactions. It does not process real orders, payments, or prescriptions, and does not claim regulatory certification.

---

## 1. Technology Stack
- **Framework:** Next.js `16.5.3` (App Router, Turbopack, static prerendering)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`) + centralized CSS design tokens (`src/app/globals.css`)
- **Validation:** `zod` (client-side prescription file validation)
- **Icons:** `lucide-react`

## 2. Project Structure
```text
src/
├── app/
│   ├── globals.css                 # Design tokens & palette variables
│   ├── layout.tsx                  # Google Fonts (Plus Jakarta Sans, Caveat, Noto Sans Devanagari, IBM Plex Mono)
│   └── page.tsx                    # Main 10-section storefront & modal/drawer orchestration
├── components/
│   ├── categories/CategoryStrip.tsx
│   ├── editorial/HealthEditorialSection.tsx
│   ├── hero/HeroSection.tsx
│   ├── layout/SiteHeader.tsx, StoreInfoSection.tsx, SiteFooter.tsx
│   ├── prescription/PrescriptionSection.tsx
│   ├── products/ProductCatalog.tsx, ProductDetailModal.tsx, CartDrawer.tsx
│   └── services/TrustSection.tsx, ServicesSection.tsx
├── data/demoStore.ts               # Configurable store profile, categories, 12 products, services, articles
├── lib/validators.ts               # Zod schema for JPG/PNG/PDF prescription validation (<= 5 MB)
└── types/pharmacy.ts               # Shared TypeScript interfaces
```

## 3. Design System & Colour Tokens
Defined in `src/app/globals.css`:
- **Warm Ivory:** `#F7F5EF` (`--bg-ivory`)
- **Deep Pharmacy Green:** `#174C3C` (`--brand-green`)
- **Soft Amber:** `#D49A48` (`--accent-amber`; `#8A5A12` for small text)
- **Warm Stone:** `#E9E5DB` (`--surface-stone`)
- **Deep Charcoal-Green:** `#26352F` (`--text-charcoal`)
- **Soft Sage:** `#DCE8DF` (`--surface-sage`)
- **Hairline Border:** `#DDD7CB` (`--border-hairline`)

## 4. Typography
Loaded via `next/font/google` in `src/app/layout.tsx`:
- **Primary UI & Headings:** `Plus Jakarta Sans`
- **Editorial Accent Phrases Only:** `Caveat` (used solely for short phrases like *"Care, close to home."*)
- **Hindi Support:** `Noto Sans Devanagari`
- **Compositions / Codes:** `IBM Plex Mono` with `tabular-nums` on prices

## 5. Image Sources & Licensing Notes
Local optimized assets stored in `public/images/`:
- `hero-pharmacy.jpg`
- `trust-pharmacist.jpg`
- `health-essentials.jpg`
- `editorial-wellness.jpg`

These 4 editorial assets were generated locally for Public Demo V1 using the workspace `image-generator` tool (no external hotlinks or third-party watermarks). For live client handovers, replace them with the client pharmacy's own verified store photography.

## 6. Implemented Functionality
1. Responsive sticky header with mobile/tablet drawer (`< 1024px`) and desktop nav (`>= 1024px`).
2. Photography-led hero with integrated medicine search and prescription jump link.
3. Asymmetric 7-category browser with English + Hindi labels that filters the catalog.
4. 12-item featured product catalog with live search, category pills, Rx-only filter, and empty state.
5. Accessible Product Detail modal & Demo Inquiry List (Cart) drawer with add/remove/quantity controls.
6. Frontend-only Prescription Assistance uploader with Zod validation (JPG, PNG, PDF up to 5 MB).
7. Pharmacy Services list distinguishing `Demo Configured` vs. `Illustrative Example`.
8. Editorial Health Guidance section with modal reader and general-awareness disclaimer.
9. Configurable Jaunpur Store Info section, Contact Placeholder modal, and 4-column Footer.

## 7. Known Limitations (V1)
- Frontend-only demo: no database, no user authentication, no order submission, no payment gateway, and no server-side prescription storage.
- Store address, phone, and stock quantities are illustrative placeholders.

## 8. Running Locally & Building for Production
```bash
npm install
npm run dev        # Local development server (http://localhost:3000)
npx tsc --noEmit   # TypeScript typecheck
npm run lint       # ESLint check
npm run build      # Production static/SSR build
npm run start      # Serve production build
```

## 9. Customizing for Another Pharmacy
1. Edit `DEMO_STORE_CONFIG`, `FEATURED_PRODUCTS`, and `PHARMACY_SERVICES` in `src/data/demoStore.ts`.
2. Replace `public/images/*` with the client's verified store and product photos.
3. Adjust `--brand-green` and `--accent-amber` in `src/app/globals.css` if custom branding is required.
