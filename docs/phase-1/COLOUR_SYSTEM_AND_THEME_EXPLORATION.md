# Colour System and Theme Exploration

**Date:** 2026-12-23  
**Accessibility Standard:** WCAG 2.1 AA minimum (`>= 4.5:1` body text, `>= 3:1` large text & UI borders/controls).

---

## 1. Selected Primary Palette — Concept 1: Civic Clinical Ledger (Retail Mode)

| Token | Role | Hex | Contrast / Usage Notes |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | Page background | `#FAF8F4` | Warm porcelain; reduces harsh glare on mobile screens |
| `--bg-surface` | Elevated / table / sheet surface | `#FFFFFF` | Pure white for crisp stock table & QR standee contrast |
| `--bg-muted` | Subtle alternating rows / headers | `#F2EFE9` | Warm stone tint; replaces heavy card borders |
| `--text-primary` | Headings & primary body | `#141C18` | Deep ink-charcoal (> 14:1 contrast on `#FAF8F4`) |
| `--text-secondary` | Captions, metadata, units | `#4A5550` | Tinted neutral (> 6.5:1 contrast on `#FAF8F4`) |
| `--brand-primary` | Primary actions, active nav, badge | `#113C2E` | Deep clinical forest green (white `#FFFFFF` text > 10:1) |
| `--brand-primary-hover` | Hover state | `#0C2B21` | Darker forest step |
| `--brand-accent` | Highlight / attention (non-text or large) | `#B45309` | Warm apothecary amber/brass (use `#92400E` for small text >= 4.5:1) |
| `--border-hairline` | 1px dividers & table rules | `#E2DDD3` | Subtle structural separation |
| `--status-success` | In Stock / Fresh (< 7 days) | `#15803D` | On `#DCFCE7` tint |
| `--status-warning` | Low Stock / Update Due (> 5 days) | `#B45309` | On `#FEF3C7` tint |
| `--status-danger` | Out of Stock / Overdue (> 7 days) | `#B91C1C` | On `#FEE2E2` tint |
| `--focus-ring` | Keyboard focus outline | `#113C2E` | 2px solid with 2px offset |

## 2. Hospital Sibling Palette — Concept 2: Swiss Medical Precision (Hospital Mode)

| Token | Role | Hex | Usage Notes |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | Page background | `#F7F9FB` | Cool clinical chalk |
| `--bg-surface` | Table & panel surface | `#FFFFFF` | High contrast for dense PTR/PTC/MRP rows |
| `--bg-muted` | Table header / zebra row | `#EDF2F7` | Cool slate tint |
| `--text-primary` | Primary text | `#0F172A` | Deep slate ink |
| `--text-secondary` | Secondary metadata | `#475569` | Slate muted |
| `--brand-primary` | Primary hospital header/CTA | `#0F2942` | Prussian hospital navy |
| `--brand-accent` | Active filter / link | `#0D7377` | Surgical teal |
| `--border-hairline` | Table & section rules | `#CBD5E1` | Crisp 1px clinical grid |

## 3. Dark Mode & Client Customisation
- **Public Storefront:** Light-mode first (optimal for daylight pharmacy counters, printed QR standees, and high-legibility medicine tables).
- **Admin Panel:** Clean high-contrast light surface (optional dark mode toggle in Phase 2+ only if requested, never forced).
- **Per-Client Branding:** Clients override only `--brand-primary` and `--brand-accent` via `config/pharmacy.json`, while PharmaCo's semantic status and text contrast tokens remain locked for accessibility.
