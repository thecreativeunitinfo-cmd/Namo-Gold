# Namo Gold & Diamond — Complete Web Project

**Brand Promise:** Purity & Surety  
**Showroom Location:** Matrix Business Center, Shriram Chowk, Kalda Corner, Chhatrapati Sambhajinagar  
**Primary Contact / WhatsApp:** `8010084418`  
**Repository:** https://github.com/thecreativeunitinfo-cmd/Namo-Gold.git  
**Status:** Phase 1 MVP Implemented (Next.js 16 + TypeScript + Tailwind CSS v4 + shadcn/ui + Local CMS)

---

## 1. Quick Start (Local Development)

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /mr; switch to /en via header toggle)
npm run lint       # ESLint check
npm run typecheck  # TypeScript check
npm run build      # Production build (27 static/SSG routes + API/admin routes)
```

- **Staff CMS Console (F10):** Open `/mr/admin` or `/en/admin` to update daily gold/silver rates, add designs, and toggle product visibility.
- **Note on Gold & Silver Rates:** Daily rates currently come from `src/data/cms/seed.json` and manual Staff CMS updates (with a `> 36h` staleness fallback to *"Call 8010084418"*). Live bullion market API sync is planned for Phase 2 once an official rate provider/spread is approved.

---

## 2. Source Specifications (`docs/`)

These foundational specifications define the original brand, content, and product requirements:

| Document | Purpose | File |
| :--- | :--- | :--- |
| **Brand & Design System** | Logo anatomy/rules, sampled purple & gold colour palette, WCAG contrast pairs, typography (`Poppins`, `Montserrat`, `Noto Sans Devanagari`), CSS tokens, components, and brand voice | [Namo_Gold_Diamond_Brand_and_Design_System.md](docs/Namo_Gold_Diamond_Brand_and_Design_System.md) |
| **Content & Hiring Kit** | Social media pillars & templates, hiring poster review, and brand launch checklist *(Note: Careers/Hiring was removed from the website scope in current build)* | [Namo_Gold_Diamond_Content_and_Hiring_Kit.md](docs/Namo_Gold_Diamond_Content_and_Hiring_Kit.md) |
| **Website PRD** | Product requirements (F1–F12), 90-day KPIs, target personas, v1 scope vs. out-of-scope, sitemap, NFRs, milestones, risks, and open questions | [Namo_Gold_Diamond_PRD.md](docs/Namo_Gold_Diamond_PRD.md) |

---

## 3. Project Implementation & Delivery Docs (`docs/`)

| # | Document | Audience | Contents | File |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Implementation Plan** | Engineering, Tech Lead, Design | Implemented Next.js 16 + shadcn/ui + Local CMS architecture (plus Sanity CMS migration path), repository structure, CSS tokens, zero-SVG CSS backdrops, uncompressed PNG logos, WhatsApp/enquiry flows, and rate widget | [01_Implementation_Plan.md](docs/01_Implementation_Plan.md) |
| **02** | **Phase Plan & Roadmap** | Project Manager, Owner, Team | Phase 0 (Discovery & Asset Intake), Phase 1 (Implemented MVP), Phase 2 (Guides, Appointments, Live Bullion Rate Sync, Savings Scheme), Phase 3 (Growth & Scale) | [02_Phase_Plan_and_Roadmap.md](docs/02_Phase_Plan_and_Roadmap.md) |
| **03** | **Information Architecture & CMS Schema** | Developers, Content Editors, UX | Active localized routes (`/mr`, `/en`, `/collections`, `/why-namo`, `/store`, `/admin`), page-by-page section breakdown, and CMS schemas | [03_Information_Architecture_and_CMS_Schema.md](docs/03_Information_Architecture_and_CMS_Schema.md) |
| **04** | **SEO, Analytics & Launch Checklist** | Marketing, QA, DevOps | `JewelryStore` JSON-LD, local Marathi/English SEO, GA4 & Meta Pixel consent-gated events, and QA/launch runbook | [04_SEO_Analytics_and_Launch_Checklist.md](docs/04_SEO_Analytics_and_Launch_Checklist.md) |
| **05** | **Client Onboarding & Content Workbook** | Showroom Owner / Client Team | Sign-off questionnaire resolving remaining Phase 0 items (store hours, policy documents, real product photo batch, live bullion rate source) | [05_Client_Onboarding_and_Content_Workbook.md](docs/05_Client_Onboarding_and_Content_Workbook.md) |

---

## 4. Core Project Guardrails

1. **Catalogue & Enquiry First (No Cart in v1):** Product cards display **photo (4:5), design name, weight range, purity, SKU**, and a prefilled **Enquire on WhatsApp** CTA—never live checkout or fixed prices.
2. **Gold Text Accessibility Rule:** Gold tones (`#F4CC6C`, `#CC9C44`, `#B47C14`) are **only** for dark purple surfaces (`#441B5D`, `#2D1545`). On white sections, always use Indigo (`#442C6C`) or Dark Gold Text (`#8A5F0A`).
3. **Uncompressed Logo Fidelity:** Header uses [namo-logo-white.png](public/brand/namo-logo-white.png) on solid `#FFFFFF`; Footer uses [namo-logo-purple.png](public/brand/namo-logo-purple.png) on matching `#622993`, both served via `<Image unoptimized />` with zero re-compression.
4. **Evidence-Backed Claims:** Every statement regarding BIS hallmarking, diamond certification, exchange, or buyback displays verification status and requires client documentation before marking verified.
5. **Bilingual Local Reach:** Marathi (`mr`) first and English (`en`) alongside, with a persistent bottom sticky bar (**Call | WhatsApp | Directions**).
