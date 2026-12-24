# Motion and Interaction Guidelines

**Date:** 2026-12-23  
**Technology:** Native CSS Transitions (Zero-bloat default); `motion` only if justified for complex state transitions.

---

## 1. Core Motion Philosophy

Patients, families, and Drug Inspectors visit a pharmacy website to **verify credentials or find a medicine immediately**. Motion must never delay information access.

### Permitted Micro-Interactions
- **Navigation & Language Switch:** Subtle `150ms cubic-bezier(0.22, 1, 0.36, 1)` underline/state transition.
- **Search & Filter Feedback:** Instant client-side or debounced (`150ms`) filtering with a subtle opacity/skeleton state during server queries.
- **Drawer / QR Modal:** Clean `180ms` ease-out reveal for mobile navigation drawer and QR standee preview.
- **Button & Row Hover:** Subtle background tint shift (`120ms`) and clear 2px keyboard focus ring.

### Strictly Forbidden
- Constantly moving/floating backgrounds or decorative blobs.
- Scroll-jacking or heavy parallax.
- Staggered entrance animations on every table row or section (delays reading).
- Bouncing badges or pulsing CTAs.

## 2. Accessibility & Performance
- **Reduced Motion:** Wrap all transitions in `@media (prefers-reduced-motion: reduce)` / Tailwind `motion-reduce:transition-none`.
- **Performance Budget:** Zero heavy animation libraries (GSAP, React Bits, Aceternity) in the public storefront bundle.
