# Namo Gold & Diamond — Complete Web Project Documentation

**Brand Promise:** Purity & Surety  
**Showroom Location:** Matrix Business Center, Shriram Chowk, Kalda Corner, Chhatrapati Sambhajinagar  
**Primary Contact / WhatsApp:** `8010084418`  
**Status:** Planning & Pre-Development (v0.1 Specs Consolidated)

---

## 1. Source Specifications (`docs/`)

These foundational documents define the brand, content, and product requirements:

| Document | Purpose | File |
| :--- | :--- | :--- |
| **Brand & Design System** | Logo anatomy/rules, sampled purple & gold colour palette, WCAG contrast pairs, typography (`Poppins`, `Montserrat`, `Noto Sans Devanagari`), CSS tokens, components, and brand voice | [Namo_Gold_Diamond_Brand_and_Design_System.md](docs/Namo_Gold_Diamond_Brand_and_Design_System.md) |
| **Content & Hiring Kit** | Social media pillars & templates, hiring poster review & suggested bilingual copy, and brand launch checklist | [Namo_Gold_Diamond_Content_and_Hiring_Kit.md](docs/Namo_Gold_Diamond_Content_and_Hiring_Kit.md) |
| **Website PRD** | Product requirements (F1–F12), 90-day KPIs, target personas, v1 scope vs. out-of-scope, sitemap, NFRs, milestones, risks, and open questions | [Namo_Gold_Diamond_PRD.md](docs/Namo_Gold_Diamond_PRD.md) |

---

## 2. Project Implementation & Delivery Docs (`docs/`)

| # | Document | Audience | Contents |
| :--- | :--- | :--- | :--- |
| **01** | **Implementation Plan** | Engineering, Tech Lead, Design | Architecture decision (Next.js + Headless CMS vs. WordPress), repository structure, CSS/design system implementation, bilingual i18n, WhatsApp/enquiry flows, gold rate widget, security, and performance budgets (`< 3s` on 4G) | [01_Implementation_Plan.md](docs/01_Implementation_Plan.md) |
| **02** | **Phase Plan & Roadmap** | Project Manager, Owner, Team | Phase 0 (Discovery & Asset Intake), Phase 1 (6-Week MVP Launch), Phase 2 (Guides, Appointments, Automated Rates, Savings Scheme), Phase 3 (Growth & Scale), with sprint tasks and exit gates | [02_Phase_Plan_and_Roadmap.md](docs/02_Phase_Plan_and_Roadmap.md) |
| **03** | **Information Architecture & CMS Schema** | Developers, Content Editors, UX | Route map, page-by-page section breakdown, component mapping, and full CMS content schemas (`Product`, `Collection`, `GoldRate`, `TrustDocument`, `JobOpening`, `Enquiry`, `SiteSettings`) | [03_Information_Architecture_and_CMS_Schema.md](docs/03_Information_Architecture_and_CMS_Schema.md) |
| **04** | **SEO, Analytics & Launch Checklist** | Marketing, QA, DevOps | `JewelryStore` / `LocalBusiness` & `JobPosting` JSON-LD, local Marathi/English SEO, GA4 & Meta Pixel event mapping to 90-day KPIs, consent banner spec, and QA/launch runbook | [04_SEO_Analytics_and_Launch_Checklist.md](docs/04_SEO_Analytics_and_Launch_Checklist.md) |
| **05** | **Client Onboarding & Content Workbook** | Showroom Owner / Client Team | Sign-off questionnaire resolving all PRD open questions, photography shot list (40–60 photos), logo/certification intake checklist, and bilingual copy worksheets | [05_Client_Onboarding_and_Content_Workbook.md](docs/05_Client_Onboarding_and_Content_Workbook.md) |

---

## 3. Core Project Guardrails (Non-Negotiable)

1. **Catalogue & Enquiry First (No Cart in v1):** Every product card displays **photo (4:5), design name, weight range, purity**, and a prefilled **Enquire on WhatsApp** CTA—never live checkout or fixed prices.
2. **Gold Text Accessibility Rule:** Gold tones (`#F4CC6C`, `#CC9C44`, `#B47C14`) are **only** for dark purple surfaces (`#441B5D`, `#2D1545`). On white backgrounds, always use Indigo (`#442C6C`) or Dark Gold Text (`#8A5F0A`).
3. **Evidence-Backed Claims:** Every statement regarding BIS hallmarking, diamond certification, exchange, or buyback must link to or be backed by client-supplied documentation before publishing.
4. **Bilingual Local Reach:** Marathi (`mr`) and English (`en`) are first-class experiences, with mobile-first UX and a persistent bottom sticky bar (**Call | WhatsApp | Directions**).
5. **Logo Integrity:** Never reconstruct the `NAMO GOLD & DIAMOND` wordmark with web fonts; always render the supplied vector/high-res logo assets following clear-space and minimum-size rules.
