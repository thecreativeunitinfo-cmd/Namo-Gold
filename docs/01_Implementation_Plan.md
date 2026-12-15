# 01 — Technical Implementation Plan

**Project:** Namo Gold & Diamond Brand Website  
**Version:** 1.0  
**Based On:** [PRD](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_PRD.md), [Brand & Design System](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_Brand_and_Design_System.md), [Content & Hiring Kit](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_Content_and_Hiring_Kit.md)

---

## 1. Architecture Decision Record (ADR): Technology Stack

Per the PRD (Section 9), two viable stacks exist. Below is the evaluation and recommended architecture.

### Option A (Recommended): Next.js (App Router) + Sanity Headless CMS + Vercel/Cloudflare
| Criterion | Assessment |
| :--- | :--- |
| **Design System Fidelity** | Exact CSS custom properties, custom corner mandalas/gold filigree, 4:5 cards, and WCAG contrast enforcement without theme overrides |
| **Performance (`< 3s` on 4G)** | Static/ISR generation + edge CDN + built-in `<Image>` automatic WebP/AVIF resizing and responsive `srcset` |
| **Bilingual Support (`mr` / `en`)** | First-class localized routing (`/mr/...`, `/en/...`) and side-by-side bilingual fields in CMS Studio |
| **Staff Admin (F10)** | Clean, mobile-friendly Sanity Studio allowing showroom staff to add/hide products, update daily gold/silver rates, and manage hiring posts without touching code |
| **Hosting Cost** | Free/low-cost tiers (Vercel Hobby/Pro + Sanity free growth tier) with zero plugin maintenance or security patching overhead |

### Option B (Alternative): WordPress + Lightweight Custom Theme + ACF/CPT
| Criterion | Assessment |
| :--- | :--- |
| **When to Choose** | If the client already owns managed WordPress hosting or has in-house staff strictly trained on WP Admin |
| **Trade-offs** | Requires caching/image optimization plugins (WebP), multilingual plugin licensing (Polylang/WPML), and ongoing security updates to meet `< 3s` 4G targets |

> **Baseline for This Plan:** All specifications below target **Option A (Next.js 15+ App Router, TypeScript, Tailwind CSS + CSS Design Tokens, `next-intl`, Sanity CMS)** while maintaining a clean CMS abstraction so content models map 1:1 if Option B is selected at Phase 0 sign-off.

---

## 2. System Architecture Overview

```mermaid
flowchart LR
    Visitor["Mobile / Desktop Visitor"] -->|HTTPS / Edge CDN| NextApp["Next.js App Router (ISR)"]
    NextApp -->|GROQ Query + Revalidate Webhook| Sanity["Sanity Headless CMS"]
    Staff["Showroom Staff"] -->|Add/Hide Products, Daily Rates, Jobs| Sanity
    Visitor -->|Prefilled Deep Link| WhatsApp["WhatsApp Business (8010084418)"]
    Visitor -->|Enquiry / Career Form| APIRoute["Next.js Server Action / API"]
    APIRoute -->|Store Lead| DB["Sanity / Resend / Google Sheet Webhook"]
    APIRoute -->|Notify Staff| EmailWA["Email / WhatsApp Alert"]
    Visitor -->|Consent Granted| Analytics["GA4 + Meta Pixel"]
```

### Core Architectural Principles
1. **Static-First with On-Demand ISR:** Product catalogue, collections, and store info render statically at the edge and revalidate instantly via CMS webhook whenever staff edit a product or update daily gold/silver rates.
2. **Zero Cart / Zero Payment Surface:** No checkout state, user auth, or payment gateway in v1—minimizing attack surface and bundle size.
3. **Consent-Gated Scripts:** GA4 and Meta Pixel scripts load **only** after user consent per NFR Section 8.

---

## 3. Repository & Directory Structure

```text
namo-gold-web/
├── public/
│   ├── brand/
│   │   ├── logo-white-bg.svg          # Primary logo on white/cream (#442C6C wordmark)
│   │   ├── logo-purple-bg.svg         # Reversed logo on Royal Purple (#612A92) + Purity & Surety
│   │   ├── logo-mark-icon.svg         # Gem + crescent ring only (< 120px width)
│   │   └── ornaments/
│   │       ├── mandala-corner.svg     # Tone-on-tone deep purple mandala
│   │       └── filigree-corner.svg    # Gold filigree bottom-corner flourish
│   └── icons/
│       └── whatsapp-brand.svg         # Official green icon used inside gold WhatsApp CTA
├── src/
│   ├── app/
│   │   ├── [locale]/                  # 'en' and 'mr' (default/priority configurable)
│   │   │   ├── layout.tsx             # Fonts, Header, StickyMobileBar, Footer, ConsentBanner, JSON-LD
│   │   │   ├── page.tsx               # F1: Home Page
│   │   │   ├── collections/
│   │   │   │   ├── page.tsx           # Collections Overview
│   │   │   │   └── [category]/page.tsx# F2: Gold, Diamond, Bridal, Silver, Coins
│   │   │   ├── why-namo/page.tsx      # Trust, Hallmark, Certification, Exchange & Buyback
│   │   │   ├── store/page.tsx         # F5 & F6: Map, Hours, Parking, Enquiry Form
│   │   │   ├── careers/page.tsx       # F7: Open Roles, Walk-in Details, Application Form
│   │   │   └── guides/                # Phase 2 (F11): Hallmark, 4Cs, Buying Gold
│   │   ├── api/
│   │   │   ├── enquiry/route.ts       # Enquiry form handler + rate-limit + notification
│   │   │   ├── careers/route.ts       # Career application handler (with resume validation)
│   │   │   └── revalidate/route.ts    # Sanity webhook -> revalidateTag / revalidatePath
│   │   ├── sitemap.ts                 # Dynamic bilingual XML sitemap
│   │   └── robots.ts                  # Robots rules
│   ├── components/
│   │   ├── ui/                        # Button, Card, SectionHeader, FormField, Badge
│   │   ├── layout/                    # Header, LanguageToggle, StickyMobileBar, FooterStrip
│   │   ├── sections/                  # Hero, PurityPromise, FeaturedCollections, GoldRateWidget, StoreCTA
│   │   ├── catalogue/                 # ProductCard, CategoryFilter, WhatsAppEnquireButton
│   │   └── forms/                     # EnquiryForm, CareerApplicationForm
│   ├── lib/
│   │   ├── cms/                       # Sanity client, GROQ queries, image URL builder
│   │   ├── whatsapp.ts                # Prefilled WhatsApp link generator (EN & MR templates)
│   │   ├── schema-org.ts              # JewelryStore, LocalBusiness, JobPosting JSON-LD builders
│   │   ├── analytics.ts               # Safe wrapper for GA4 & Meta Pixel events
│   │   └── validation.ts              # Zod schemas for Indian phone (+91/10-digit), forms
│   ├── messages/
│   │   ├── en.json                    # UI chrome & static labels (English)
│   │   └── mr.json                    # UI chrome & static labels (Marathi - Devanagari)
│   └── styles/
│       └── tokens.css                 # Exact CSS custom properties from Brand & Design System
└── sanity/
    ├── sanity.config.ts
    └── schemas/                       # Product, Collection, GoldRate, TrustDoc, JobOpening, SiteSettings
```

---

## 4. Design System & Styling Implementation

### 4.1 CSS Design Tokens (`src/styles/tokens.css`)
Implement the exact sampled tokens from Section 6 of the Brand & Design System:

```css
:root {
  --purple-royal: #612A92;
  --purple-deep: #441B5D;
  --purple-panel: #2D1545;
  --indigo: #442C6C;
  --gold-light: #F4CC6C;
  --gold-mid: #CC9C44;
  --gold-deep: #B47C14;
  --gold-text-on-white: #8A5F0A;
  --cream: #FCE4B4;
  --lavender: #F4E4FC;
  --lilac-line: #B48CCC;
  --white: #FFFFFF;
  --gradient-gold: linear-gradient(135deg, #F4CC6C 0%, #CC9C44 50%, #B47C14 100%);
  --font-display: var(--font-poppins), sans-serif;
  --font-label: var(--font-montserrat), sans-serif;
  --font-mr: var(--font-noto-devanagari), sans-serif;
}
```

### 4.2 Typography & Multilingual Font Loading
Load fonts via `next/font/google` with `display: 'swap'` and subset optimization to protect the `< 3s` 4G budget:
- `Poppins` (weights `400`, `500`, `600`) — Display (`48–64px`, LH `1.1`), H1 (`36px`, LH `1.2`), H2 (`28px`, LH `1.25`), H3 (`20px`, LH `1.3`), Body (`16–18px`, LH `1.6`).
- `Montserrat` (weights `400`, `600`, `700`, `800`) — Eyebrows/Labels (`12–13px`, uppercase, `+0.10em` tracking, LH `1.4`), Buttons (`15px`, LH `1`).
- `Noto Sans Devanagari` (weights `400`, `500`, `700`) — Applied via `[lang="mr"]` selector for Marathi body (`17–19px`, LH `1.7`) and headings (`णमो गोल्ड & डायमंड`).

### 4.3 Logo & Ornament Rules in Code
- **Responsive Logo Component (`<BrandLogo variant="reversed" | "primary" />`):**
  - Renders `<img src="/brand/logo-purple-bg.svg" />` inside header/footer dark purple surfaces.
  - Below `160px` container width, switches to SVG asset without tagline (`Purity & Surety`).
  - Below `120px` width (e.g., compact mobile sticky header or favicon), renders `logo-mark-icon.svg` (gem + crescent ring only).
  - Enforces minimum padding equal to the cap height of `N` via CSS margin/padding tokens.
- **Mandala & Filigree Ornaments:** Inline/background SVGs with `aria-hidden="true"` and `pointer-events: none`, kept strictly subtle (opacity `0.06–0.12` tone-on-tone on `#441B5D`).

### 4.4 WCAG Contrast Guardrails
- **Lint/Design Token Policy:** Gold text utilities (`text-gold-light`, `text-gold-mid`) are restricted to dark surfaces (`bg-purple-deep`, `bg-purple-panel`, `bg-purple-royal`).
- Any light/white card or print-style section must use `text-indigo` (`#442C6C`) for body/headings and `text-gold-on-white` (`#8A5F0A`) if gold-toned emphasis is needed.

---

## 5. Component & Feature Implementation Specs

### 5.1 Core UI Components (Brand Spec Section 5)
| Component | Implementation Details |
| :--- | :--- |
| **Primary Button** | `#F4CC6C` background, `#441B5D` text, `8px` radius, `48px` min-height (`min-w-[48px]`), Montserrat 700 `15px`. Hover: `#CC9C44`. Focus: `2px` outline `#FCE4B4`. |
| **Secondary Button** | Transparent background, `1.5px solid #F4CC6C`, `#F4CC6C` text, `8px` radius, `48px` height. Hover: `rgba(244, 204, 108, 0.12)`. |
| **WhatsApp Button** | Follows **Primary Button** gold styling; only the embedded WhatsApp SVG icon uses official WhatsApp green (`#25D366`) inside a crisp badge/container. |
| **Product Card** | `#2D1545` (`--purple-panel`) fill, `16px` border-radius, `1px solid #B48CCC` (`--lilac-line`). `4:5` aspect-ratio image (`object-cover`), eyebrow (`weight range • purity`), H3 product name (`#FCE4B4`), and prefilled **Enquire on WhatsApp** CTA. **No price field rendered.** |
| **Section Header** | Eyebrow in `#F4CC6C` (uppercase, `+10%` tracking), H2 in `#FCE4B4`, followed by a `48px × 2px` `#F4CC6C` divider bar. |
| **Sticky Mobile Bar** | Fixed bottom bar (`md:hidden`), `#441B5D` background, `1px solid #B48CCC` top border, safe-area-inset-bottom padding, 3 equal touch targets (`>= 48px` height): **Call** (`tel:+918010084418`), **WhatsApp**, **Directions** (Google Maps pin URL). |
| **Footer Strip** | `#2D1545` or `#441B5D` surface enforcing exact Brand Spec order: **Phone with Gold Light icon** → **1px vertical/horizontal gold divider** → **Showroom address** (`Matrix Business Center, Shriram Chowk, Kalda Corner, Chhatrapati Sambhajinagar`). |

### 5.2 WhatsApp Prefilled Enquiry Utility (`src/lib/whatsapp.ts`)
Generates encoded `https://wa.me/918010084418?text=...` links dynamically:
- **Product Card:**  
  - EN: `"Hello Namo Gold & Diamond, I would like to enquire about: {productName} ({purity}, {weightRange}). Link: {productUrl}"`
  - MR: `"नमस्कार णमो गोल्ड & डायमंड, मला {productName} ({purity}, {weightRange}) या दागिन्याबद्दल माहिती हवी आहे. लिंक: {productUrl}"`
- **Careers / Walk-in:**  
  - EN/MR prefilled message with role title (`Cashier` / `Sales Executive`) and candidate name.
- **General / Sticky Bar:**  
  - Prefilled greeting prompting showroom visit or design enquiry.

### 5.3 Enquiry & Career Forms (F6, F7)
- **Fields (Enquiry F6):**
  - Full Name (`required`, min 2 chars)
  - Mobile Number (`required`, validated Indian 10-digit mobile `^[6-9]\d{9}$`)
  - Jewellery Interest (`select`: Gold, Diamond, Bridal, Coins & Bars, Silver, General Visit)
  - Preferred Visit Date (`optional` date picker, `min=today`)
  - Notes / Design Reference (`optional`, auto-populated if navigated from a product)
- **Fields (Careers F7):**
  - Role Applying For (`Cashier`, `Sales Executive`, or CMS-configured active roles)
  - Full Name, Mobile Number, Years of Experience
  - Optional Resume Upload (PDF/DOCX/JPG/PNG, max 3 MB, MIME-type validated server-side) OR instant "Apply via WhatsApp" / "Call 8010084418" actions.
- **Spam Protection & Delivery:**
  - Honeypot field + Cloudflare Turnstile (invisible/managed widget) to prevent bot submissions.
  - Server Action / API validates payload with `zod`, persists lead record in Sanity/DB (or Google Sheets webhook), sends instant email/WhatsApp notification to showroom manager, and returns confirmation state with an optional "Continue on WhatsApp" button.

### 5.4 Daily Gold & Silver Rate Widget (F8)
- **Display Placement:** Compact ticker/strip below hero on Home Page and in header/collections drawer, showing:
  - 24K (999) Gold per 10g
  - 22K (916) Hallmark Gold per 10g
  - 18K Gold per 10g (optional)
  - Silver per 1kg / 10g
  - **"Last updated: DD MMM YYYY, HH:MM IST"** + disclaimer: *"Indicative showroom rates; making charges & GST extra."*
- **Update Mechanism (v1 vs Phase 2):**
  - **v1 (Reliable & Zero External Dependency):** Showroom staff update daily morning rates in 30 seconds via Sanity CMS (`GoldRate` singleton); webhook revalidates the site in `< 2 seconds`. If rates haven't been updated for `> 36 hours`, UI gracefully switches from exact badge to *"Call 8010084418 for today's live rate"* so stale rates never mislead customers.
  - **Phase 2:** Optional integration with a verified Indian bullion feed (if approved by owner) with manual override.

### 5.5 Bilingual Language Toggle (F9)
- Top navigation toggle (`मराठी | EN`) persists preference in cookie (`NEXT_LOCALE`) and switches URL between `/mr/...` and `/en/...`.
- Default landing behavior: Configurable in Phase 0 (recommended `/mr` default or browser `Accept-Language` with prominent toggle, since Brand Voice states *"Marathi first for local audiences, English alongside"*).
- Fallback rule: If a newly added product in CMS lacks a Marathi description, fall back cleanly to English rather than rendering empty fields, and flag missing translations inside CMS Studio.

---

## 6. Non-Functional Requirements & Quality Targets

| Category | Target / Standard | Technical Implementation |
| :--- | :--- | :--- |
| **Performance (NFR-1)** | `< 3.0s` LCP & FCP on simulated Fast 4G | Next.js SSG/ISR, font subsetting, `<Image>` with `sizes` + WebP/AVIF, zero heavy third-party sliders, bundle budget `< 140 KB` gzipped JS |
| **Image Pipeline (NFR-2)** | All photos WebP/AVIF, max width 1200px, `< 150 KB` | Sanity Image CDN (`?auto=format&fit=max&q=80`) + strict 4:5 aspect container (`aspect-[4/5]`) |
| **Accessibility (NFR-3)** | WCAG 2.1 AA minimum (AAA on primary dark-purple pairs) | Keyboard-navigable menus/modals, `48px` touch targets, `aria-label` on icon buttons, `lang="mr"` / `lang="en"` attribute switching |
| **SEO & Schema (NFR-4)** | Valid `JewelryStore` + `LocalBusiness` JSON-LD | Automated structured data injection per page + bilingual `hreflang` links |
| **Privacy & Consent (NFR-5)** | Consent notice before GA4 / Meta Pixel fire | Lightweight bottom-left/top banner storing choice in `localStorage` + `Consent Mode v2` |
| **Security** | HTTPS, CSP, CSRF-safe API routes | Strict `Content-Security-Policy`, `X-Frame-Options: DENY`, Zod input sanitization, upload size/type enforcement |

---

## 7. Risks & Engineering Mitigations

| Risk (from PRD + Technical) | Impact | Mitigation |
| :--- | :--- | :--- |
| **Product photography delayed** | Blocks launch of Collection pages | Build CMS & UI with 5–10 placeholder studio slots per category + launch MVP with minimum 20 curated photos (per Content Kit Checklist) and batch-upload the remaining 20–40 post-launch |
| **Daily gold price fluctuation** | Customer disputes over stale prices | **Never show product prices** on product cards (weight range + purity only); add staleness guard (`> 36h`) on the daily rate widget |
| **Unsubstantiated purity claims** | Legal/reputational risk | CMS enforces a required `linkedTrustDocument` reference on purity badges before publishing |
| **Low-contrast gold on white** | Fails WCAG & brand spec | Automated CSS custom properties + Storybook/Playwright contrast audit in CI |
| **Slow 4G mobile experience** | High bounce rate from local ads | No autoplay background videos; inline SVGs for mandalas; strict Lighthouse CI check (`Performance >= 90` on mobile) |
