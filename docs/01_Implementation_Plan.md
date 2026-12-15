# 01 — Technical Implementation Plan

**Project:** Namo Gold & Diamond Brand Website  
**Version:** 1.1 (Synced with Implemented Phase 1 Codebase)  
**Based On:** [PRD](docs/Namo_Gold_Diamond_PRD.md), [Brand & Design System](docs/Namo_Gold_Diamond_Brand_and_Design_System.md), [Content & Hiring Kit](docs/Namo_Gold_Diamond_Content_and_Hiring_Kit.md)

---

## 1. Architecture Decision Record (ADR): Technology Stack

### Implemented Baseline: Next.js 16.5 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui + Local CMS Adapter
| Layer | Implemented Choice | Notes / Production Upgrade Path |
| :--- | :--- | :--- |
| **Framework** | Next.js 16.5.1 (App Router, Turbopack), React 19, TypeScript 6 | Static/SSG generation for all localized pages + dynamic `/[locale]/admin` and `/api/*` |
| **Styling & UI** | Tailwind CSS v4 + CSS Design Tokens (`tokens.css`) + **shadcn/ui** (`new-york`, `cva`, `clsx`, `tailwind-merge`) | Zero `.svg` asset files; pure CSS velvet/gold backdrops + `lucide-react` (`strokeWidth={1.5}`) + `react-icons/fa` (`FaWhatsapp`) |
| **Bilingual i18n** | Dynamic `[locale]` route segment (`mr` default, `en` alongside) + `src/messages/*.json` | Cookie `NEXT_LOCALE` persisted on toggle |
| **CMS & Persistence** | Typed CMS repository (`src/lib/cms/repository.ts`) seeded from `src/data/cms/seed.json` with local `/api/admin/cms` overrides | Designed to swap cleanly to **Sanity Headless CMS** or WordPress REST/GraphQL when moving to multi-editor cloud production |
| **Validation & Forms** | Zod v4 (`src/lib/validation.ts`) + Honeypot + optional webhook (`LEAD_NOTIFICATION_WEBHOOK_URL`) | Local JSONL persistence (`data/submissions/enquiries.jsonl`) with serverless fallback |

---

## 2. System Architecture Overview

```mermaid
flowchart LR
    Visitor["Mobile / Desktop Visitor"] -->|HTTPS / Edge CDN| NextApp["Next.js 16 App Router (SSG / Dynamic)"]
    NextApp -->|Typed Repository| CMSStore["Seed JSON + Local Overrides (Sanity-Ready)"]
    Staff["Showroom Staff"] -->|/[locale]/admin (F10)| AdminAPI["/api/admin/cms -> revalidatePath"]
    AdminAPI --> CMSStore
    Visitor -->|Prefilled Deep Link| WhatsApp["WhatsApp Business (8010084418)"]
    Visitor -->|Enquiry Form (F6)| EnquiryAPI["/api/enquiry (Zod + Honeypot)"]
    EnquiryAPI -->|Lead Record + Webhook| Notify["Showroom Alert / Log"]
    Visitor -->|Consent Granted| Analytics["GA4 + Meta Pixel"]
```

### Core Architectural Principles
1. **Static-First with On-Demand Revalidation:** Localized Home, Collections, Why Namo, and Store pages pre-render statically (`27` routes) and revalidate on CMS updates via `revalidatePath("/", "layout")`.
2. **Zero Cart / Zero Payment Surface:** Catalogue & WhatsApp/form enquiry only in v1.
3. **Consent-Gated Telemetry:** GA4 and Meta Pixel load **only** after explicit user consent via `ConsentBanner`.
4. **Zero `.svg` Asset Files:** All visual backdrops and dividers use pure CSS radial/linear gradients and UI framing (`LuxuryBackdrop.tsx`), while imagery uses Nano Banana `.jpg` photography and uncompressed `.png` brand logos.

---

## 3. Repository & Directory Structure (Current)

```text
Namo Gold/
├── public/
│   ├── brand/
│   │   ├── namo-logo-white.png        # Uncompressed 553x206 PNG on #FFFFFF (Navbar & favicon)
│   │   ├── namo-logo-purple.png       # Uncompressed 716x238 PNG on #622993 (Footer)
│   │   └── ...                        # Source/HD logo variants
│   └── images/
│       ├── hero-bridal-showcase.jpg   # Nano Banana bridal showcase (arched Hero)
│       ├── showroom-editorial.jpg     # Nano Banana luxury showroom interior
│       └── catalogue/                 # Nano Banana 3:4/4:5 studio jewellery photos (.jpg)
├── src/
│   ├── app/
│   │   ├── [locale]/                  # 'mr' (default) and 'en'
│   │   │   ├── layout.tsx             # Header, Footer, StickyMobileBar, ConsentBanner, JSON-LD
│   │   │   ├── page.tsx               # F1: Home Page (Arch Hero, Gold Rates, White Trust, Collections, Featured, Showroom)
│   │   │   ├── collections/
│   │   │   │   ├── page.tsx           # Collections Overview + Full Filterable Catalogue
│   │   │   │   └── [slug]/page.tsx    # F2/F3: Gold, Diamond, Bridal, Coins, Silver
│   │   │   ├── why-namo/page.tsx      # Purity, Hallmark, Certification, Exchange & Making Charges
│   │   │   ├── store/page.tsx         # F5/F6: Showroom Details, Map Link & Enquiry Form
│   │   │   └── admin/page.tsx         # F10: Staff CMS Console (Rates, Add/Hide Products)
│   │   ├── api/
│   │   │   ├── enquiry/route.ts       # Enquiry form handler + Zod + optional webhook
│   │   │   └── admin/cms/route.ts     # Staff CMS rate & product updates + revalidatePath
│   │   ├── layout.tsx                 # Google Fonts (Poppins, Montserrat, Noto Sans Devanagari)
│   │   ├── page.tsx                   # Redirects '/' -> '/mr'
│   │   ├── sitemap.ts                 # Dynamic bilingual XML sitemap
│   │   └── robots.ts                  # Robots rules (disallows /api/ and /*/admin)
│   ├── components/
│   │   ├── ui/                        # shadcn/ui: button, badge, card, icon (ShadcnIconBadge, WhatsAppBadgeIcon), BrandLogo, LuxuryBackdrop, SectionHeader, WhatsAppButton
│   │   ├── layout/                    # Header, Footer, StickyMobileBar, ConsentBanner
│   │   ├── sections/                  # GoldRateWidget
│   │   ├── catalogue/                 # ProductCard, CollectionCatalogue
│   │   ├── forms/                     # EnquiryForm
│   │   └── admin/                     # StaffCmsConsole
│   ├── data/cms/seed.json             # Bilingual seed catalogue, store settings, rates, trust docs
│   ├── lib/
│   │   ├── cms/                       # types.ts, repository.ts (with 36h staleness guard)
│   │   ├── i18n/                      # config.ts, messages.ts
│   │   ├── analytics.ts               # Consent-gated GA4 & Meta Pixel wrapper
│   │   ├── schema-org.ts              # JewelryStore JSON-LD builder
│   │   ├── utils.ts                   # shadcn cn() helper
│   │   ├── validation.ts              # Zod v4 schemas for Indian mobile & CMS updates
│   │   └── whatsapp.ts                # Prefilled WhatsApp link builder (MR & EN)
│   ├── messages/
│   │   ├── en.json                    # English UI strings
│   │   └── mr.json                    # Marathi (Devanagari) UI strings
│   └── styles/tokens.css              # CSS custom properties from Brand & Design System
└── components.json                    # shadcn/ui configuration (new-york, lucide)
```

---

## 4. Design System & Visual Implementation

### 4.1 Colour Rhythm (Purple, Gold & Crisp White)
- **Header (`Header.tsx`):** Deep Purple `#441B5D` announcement ribbon (`Kalda Corner` + `8010084418`) above a solid `#FFFFFF` navigation bar matching `namo-logo-white.png`, Indigo `#442C6C` links, and a `2px` metallic gold gradient bottom border.
- **Hero (`HeroLuxuryBackdrop` + arched showcase):** Velvet purple gradient mesh (`#220D35` → `#441B5D` → `#612A92` → `#2D1545`), warm golden spotlight, diagonal gold light rays, concentric gold architectural arch locked behind `hero-bridal-showcase.jpg`, white-and-gold tagline bar, and dual CTAs (**Explore Collections** + **Visit Showroom**).
- **Alternating Sections:** Crisp white (`#FFFFFF`) editorial lattice sections (`IvoryLatticeBackdrop`) for Trust Pillars, Featured Designs, and inner page bodies—strictly using Indigo (`#442C6C`) headings/body and Dark Gold (`#8A5F0A`) eyebrows per WCAG contrast rules—alternating with Deep Purple (`#441B5D` / `#2D1545`) sections.
- **Footer (`Footer.tsx`):** Solid `#622993` matching `namo-logo-purple.png`, paired with the mandatory `#2D1545` Footer Strip (`8010084418` | gold divider | showroom address).

### 4.2 Uncompressed Logo & Icon Standards
- **Logos (`BrandLogo.tsx`):** Renders `namo-logo-white.png` (`553×206`) and `namo-logo-purple.png` (`716×238`) with `unoptimized` so Next.js never blurs or re-compresses wordmark typography.
- **Icons (`src/components/ui/icon.tsx`):**
  - `WhatsAppBadgeIcon`: Authentic `FaWhatsapp` (`react-icons/fa`) inside a `#25D366` circular badge (`ring-2 ring-white/85`) on gold buttons (`WhatsAppButton` and `StickyMobileBar`).
  - `ShadcnIconBadge`: Circular royal purple & gold medallion seals (`royalGold` on white cards, `midnightGold` on dark cards) with unified `strokeWidth={1.5}` `lucide-react` icons across the site.

---

## 5. Feature Specs (Implemented v1)

### 5.1 Daily Gold & Silver Rate Widget (`GoldRateWidget.tsx`)
- Displays **24K Gold (10g)**, **22K 916 Gold (10g)**, **18K Gold (10g)**, and **Silver (1kg)** with formatted timestamp and indicative disclaimer.
- **Current Sync Behaviour:** Rates are **not** synced to a live external market API yet; they read from `seed.json` / Staff CMS overrides (`/[locale]/admin`). If `updatedAt` is older than **36 hours**, the widget hides stale prices and shows *"Call 8010084418 for today's live showroom gold & silver rates."*

### 5.2 WhatsApp & Enquiry Flows (`whatsapp.ts`, `EnquiryForm.tsx`, `/api/enquiry`)
- Every `ProductCard` generates a bilingual prefilled `https://wa.me/918010084418?text=...` link containing design name, SKU, purity, and weight range (no prices).
- `EnquiryForm` validates name, Indian 10-digit mobile (`^[6-9]\d{9}$`), interest, optional visit date, notes, and honeypot via Zod v4.

### 5.3 Scope Note (Careers Removed)
- Per owner/project direction, the **Careers** page (`/careers`), `/api/careers`, `CareerApplicationForm`, and navigation/footer hiring links were removed from the web application.
