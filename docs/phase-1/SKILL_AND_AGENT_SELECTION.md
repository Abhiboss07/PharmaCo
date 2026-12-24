# Skill and Agent Selection for PharmaCo

**Date:** 2026-12-23  
**Selection Method:** `skill-select` v6.0 (`skill-selector.py`) + `AGENT_SELECTION_MATRIX.md` + `AGENT_CONFLICT_REPORT.md`  
**Principle:** Smallest Useful Team (2–3 specialists per phase; zero bloat).

---

## 1. Phase-by-Phase Specialist Team

| PharmaCo Workstream | Selected Skills | Selected Agents (Max 2–3) | MCP / CLI Tools | Arbitration Order |
| :--- | :--- | :--- | :--- | :--- |
| **1. Product Research** | `karpathy-guidelines`, `brainstorming` | `agency-product-manager`, `agency-reality-checker` | `search_web` | Karpathy (tradeoffs) -> Brainstorming (spec) -> Product Manager -> Reality Checker |
| **2. Regulatory Research** | `karpathy-guidelines` | `agency-compliance-auditor` (or `agency-reality-checker` for evidence grading) | `search_web`, `obscura` | Evidence-first classification; no legal claims without primary circular |
| **3. Architecture & API Design** | `architecture-decision-records`, `api-design`, `ponytail` | `ecc:architect`, `agency-backend-architect` | `diagram-design`, `context7` | ECC Architect (boundaries) -> Backend Architect (data/API) -> ADR -> Ponytail (restraint) |
| **4. UI/UX Design** | `ui-ux-pro-max`, `design-taste-frontend`, `impeccable` | `agency-ui-designer`, `agency-ux-researcher` | `Playwright` MCP | `ui-ux-pro-max` (tokens) -> Taste (art direction) -> UI Designer -> Impeccable (critique) |
| **5. Frontend Development** | `design-taste-frontend`, `impeccable`, `ponytail`, `karpathy-guidelines` | `agency-frontend-developer` | `context7`, `Playwright` MCP, `Obscura` | Taste + Tokens -> Frontend Dev -> Impeccable polish -> Playwright visual check |
| **6. Database & Security Design** | `backend-patterns`, `ponytail` | `agency-database-optimizer`, `ecc:database-reviewer`, `ecc:security-reviewer` | `gitleaks`, `trivy` | DB Optimizer (schema) -> ECC DB Reviewer -> ECC Security Reviewer -> Gitleaks/Trivy |
| **7. Testing & QA** | `test-driven-development`, `systematic-debugging`, `verification-before-completion` | `agency-qa-engineer`, `agency-reality-checker` | `Playwright` MCP, `Obscura` | TDD (failing tests first) -> QA Engineer (E2E matrix) -> Reality Checker (edge cases) |
| **8. Documentation & Code Review** | `humanizer`, `ponytail`, `requesting-code-review` | `agency-code-reviewer`, `ecc:code-simplifier` | `gitleaks`, `trivy` | Code Reviewer -> Code Simplifier -> Humanizer (clear client handover docs) |

## 2. Deliberately Excluded Skills/Agents
- **Excluded:** Mobile/Game/GIS/Video/XR agents, `google-maps-scraper` (violates ToS & project rules), `firecrawl` / `scrapling` (unnecessary for Phase 1–2), and `ECC global hooks` (already excluded by ecosystem conflict audit).
