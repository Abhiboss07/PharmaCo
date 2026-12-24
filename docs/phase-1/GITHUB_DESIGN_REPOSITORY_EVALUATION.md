# GitHub Design Repository Evaluation

**Date:** 2026-12-23  
**Purpose:** Evaluate open-source UI, theming, and motion repositories for production suitability, licensing, accessibility, and whether they foster distinctive craft vs. generic template aesthetics.

---

## 1. Repository Comparison Matrix

| Repository | GitHub Stars (`2026-12-23`) | Licence | Maintenance | Accessibility & Production Fit | Generic vs. Distinctive | Decision |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **`shadcn-ui/ui`** | ~131k+ | MIT | Very Active | High (Radix UI primitives + WAI-ARIA + Tailwind) | Neutral foundation; looks generic **only** if left unstyled | **Adopt** (unstyled/customized primitives only) |
| **`radix-ui/themes`** | ~8.9k | MIT | Active | High (Radix accessibility) | Opinionated SaaS look; redundant with Tailwind + shadcn | **Skip** |
| **`jnsahaj/tweakcn`** | ~10.7k+ | Apache-2.0 | Active | Theme token generator for shadcn/ui | Useful *design-time* tool for previewing OKLCH/CSS tokens | **Reference only** (no runtime dep) |
| **`shadcn/originui`** (Origin UI) | ~18k+ | MIT | Active | Good copy-paste Tailwind/Radix patterns (tables, inputs, badges) | Clean, restrained utility patterns | **Selective inspiration** (tables/search inputs) |
| **`cschroeter/park-ui`** | Active community | MIT | Active | Ark UI / Zag.js based | Redundant with Radix/shadcn ecosystem | **Skip** |
| **`magicuidesign/magicui`** | ~24k+ | MIT (core) | Active | Heavy marketing/SaaS effects; Pro blocks paid | Strongly encourages generic AI SaaS look | **Reject** |
| **`DavidHDev/react-bits`** | ~53.7k+ | MIT (core) | Active | Decorative animated backgrounds/text; Pro paid | Encourages flashy, non-healthcare motion | **Reject** |
| **Aceternity UI** | ~19k+ footprint | **Proprietary / Custom** | Active | Heavy 3D/glow/card effects; redistribution restricted | Strongly generic AI look + restrictive licence | **Reject** |
| **`21st-dev/magic-mcp`** | ~7.1k+ | ISC / Apache-2.0 | Active | Component marketplace MCP | Unnecessary; we have `ui-ux-pro-max` + `impeccable` | **Skip** |
| **`motiondivision/motion`** | ~37k+ | MIT | Active | Respects `MotionConfig reducedMotion="user"` | Clean if restricted to 1–2 subtle transitions | **Optional** (prefer CSS transitions first; add only if needed) |
| **`greensock/GSAP`** | ~32k+ | **GreenSock No-Charge** (non-MIT) | Active | Powerful timeline engine; overkill for pharmacy lookup | Overweight for ₹0 mobile-first pharmacy sites | **Reject** |

## 2. Selection Summary
- **Keep lean (`ponytail` principle):** Use **Tailwind CSS + selective `shadcn/ui` primitives** (Table, Dialog, Input, Select, Sheet) styled with a custom PharmaCo design token system, plus **native CSS transitions** (zero motion runtime bloat unless a specific interactive state warrants `motion`).
