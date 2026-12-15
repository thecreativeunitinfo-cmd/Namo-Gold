# 02 — Phase Plan & Delivery Roadmap

**Project:** Namo Gold & Diamond Web Project  
**Timeline Horizon:** Phase 0–1 (6-Week MVP Launch) → Phase 2 (Weeks 7–10 Enhancements) → Phase 3 (Months 3–6+ Growth)  
**Aligned With:** [PRD Milestones (Section 10)](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_PRD.md#L124-L133) & [Content Launch Checklist](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_Content_and_Hiring_Kit.md#L63-L75)

---

## Roadmap Overview

```mermaid
flowchart LR
    P0["Phase 0 (Week 1): Discovery, Assets & Sign-Off"] --> P1A["Phase 1A (Weeks 2-3): Design System & Page Prototypes"]
    P1A --> P1B["Phase 1B (Done): Build, Nano Banana Assets, CMS & UI"]
    P1B --> P1C["Phase 1C (Next): Client Content Sign-Off, QA & Launch"]
    P1C --> P2["Phase 2: Buying Guides, Appointments & Live Bullion Rate Sync"]
    P2 --> P3["Phase 3: Shortlist Tray, Hindi Locale & CRM"]
```

---

## Phase 0 — Discovery, Assets & Sign-Off (Week 1)

**Goal:** Resolve all PRD open questions, lock the tech stack, gather high-res brand/product assets, and establish Google Business Profile & social baselines before UI build begins.

### Deliverables & Tasks
1. **Owner Sign-Off Meeting (Complete [05_Client_Onboarding_and_Content_Workbook.md](05_Client_Onboarding_and_Content_Workbook.md)):**
   - Confirm v1 scope is a catalogue & enquiry showroom website (not e-commerce checkout).
   - Confirm whether Kalda Corner is the sole branch.
   - Confirm launch languages (Marathi + English baseline; Hindi deferred or included).
   - Confirm official public phone/WhatsApp (`8010084418`), store hours, and parking notes.
   - *(Note: Careers/Hiring was removed from the active website scope; retain only for offline walk-in posters if needed.)*
   - Confirm Daily Gold/Silver Rate source (staff CMS daily entry vs. external bullion feed).
2. **Brand & Visual Asset Collection:**
   - Obtain original vector logo files (`.svg` or `.ai`) or transparent high-res PNGs (primary on white + reversed on Royal Purple `#612A92`).
   - Verify exact sampled hex colours against original logo artwork.
   - Collect showroom interior/exterior photos and owner/manager introduction photo.
3. **Trust & Policy Documentation:**
   - Collect BIS Hallmark registration/assurance wording and diamond certification (IGI/GIA/SGL) documents.
   - Finalize plain-language Exchange, Buyback, and Making Charge policy copy (Marathi + English).
4. **Local Digital Presence Setup (Parallel Track):**
   - Claim/update Google Business Profile (GBP) with identical logo, `8010084418`, and `Matrix Business Center, Shriram Chowk, Kalda Corner` address.
   - Create/align Instagram and Facebook profiles with reversed logo on `#612A92`.
   - Start studio shoot for minimum **20 product photos** (MVP batch) toward **40–60 total photos** on consistent dark purple or soft gold-lit backgrounds.
5. **Engineering Setup:**
   - Initialize Git repository, CI pipeline, hosting environment (Vercel/Cloudflare), and Sanity CMS workspace.

### Phase 0 Exit Gate
- [ ] PRD Open Questions (Section 12) signed off by owner.
- [ ] Original logo SVG/PNG received and verified.
- [ ] First 20 product photos scheduled/in-progress + Store hours & policy docs approved.
- [ ] Domain & DNS access confirmed.

---

## Phase 1 — MVP Brand Showroom Website (Weeks 2–6)

**Goal:** Deliver and launch the bilingual (Marathi + English) catalogue and enquiry-led showroom website covering **F1–F6, F8–F10**. *(Codebase implemented & pushed to GitHub; awaiting client photos, policy documents, and domain cutover for launch.)*

### Week 2: Design System & Homepage Design
- **Tasks:**
  - Implement CSS design tokens (`tokens.css`), font loading (`Poppins`, `Montserrat`, `Noto Sans Devanagari`), and WCAG contrast checks.
  - Build core UI library with **shadcn/ui** (`Button`, `Badge`, `Card`, `CardLight`, `ShadcnIconBadge`, `WhatsAppBadgeIcon` with `FaWhatsapp`), Section Headers, pure CSS backdrops (`HeroLuxuryBackdrop`, `PurpleGoldAura`, `IvoryLatticeBackdrop`), and uncompressed PNG brand logos.
  - Design & prototype **Home Page (F1)**: Hero with `Purity & Surety` promise, Daily Gold/Silver Rate strip (F8), Featured Collections grid, Why Namo trust highlights, Store CTA, and Footer Strip.
  - Build **Sticky Mobile Bar (F4)** (`Call | WhatsApp | Directions`).
- **Deliverable:** Live staging preview of Design System + Home Page (Desktop & Mobile 375px) for owner review.

### Week 3: Inner Page Designs & Owner Review
- **Tasks:**
  - Design & prototype **Collections Overview & Category Pages (F2)**: Gold, Diamond, Bridal, Silver, Coins + Product Cards (F3) with 4:5 photos, weight range, purity, and prefilled WhatsApp enquiry.
  - Design & prototype **Why Namo Page**: Purity promise, BIS Hallmark, diamond certification proof gallery, exchange & buyback policy.
  - Design & prototype **Store & Contact Page (F5 & F6)**: Interactive/embedded Google Map, store hours, landmark & parking notes, and Enquiry Form.
  - ~~Design & prototype **Careers Page (F7)**~~ *(Removed from website scope per project direction).*
  - Conduct **Owner Design Review** (Marathi & English copy walkthrough); lock UI before full backend/CMS wiring.
- **Deliverable:** Owner sign-off on all 5 core page templates.

### Weeks 4–5: Development, CMS Integration & Catalogue Upload
- **Tasks:**
  - Configure Sanity CMS schemas (`Product`, `Collection`, `GoldRate`, `TrustDocument`, `JobOpening`, `SiteSettings`, `Enquiry`) and role-based staff access (F10).
  - Implement Next.js App Router pages connected to Sanity GROQ queries + on-demand ISR webhook (`/api/revalidate`).
  - Implement **Language Toggle (`मराठी | EN`) (F9)** across navigation, static labels (`messages/mr.json`, `messages/en.json`), and CMS bilingual fields.
  - Implement **Enquiry Form (F6)** & **Career Application API (F7)** with Zod validation, Turnstile spam protection, lead storage, and instant manager email/WhatsApp alert.
  - Build `src/lib/whatsapp.ts` prefilled message generator for every product card and role.
  - Upload initial catalogue batch (**20–60 photos** across Gold, Diamond, Bridal, Coins, Silver) in WebP format with weight ranges, purities, and linked trust documents.
  - Train showroom staff (30-minute recorded session) on adding/hiding products and updating daily gold/silver rates.
- **Deliverable:** Feature-complete staging build populated with real products and bilingual copy.

### Week 6: Testing, SEO Setup, Consent & Launch
- **Tasks:**
  - Implement `JewelryStore` JSON-LD schema, `sitemap.ts`, `robots.ts`, and bilingual `hreflang` tags.
  - Configure Consent Notice + GA4 + Meta Pixel event tracking mapped to 90-day KPIs.
  - Execute full QA suite: mobile responsiveness (360px–430px Android devices), Fast 4G Lighthouse audit (`< 3.0s` LCP/FCP), WCAG contrast verification, WhatsApp deep-link testing, form submission tests.
  - Production DNS cutover, SSL verification, Google Search Console sitemap submission, and GBP website URL update.
- **Phase 1 Exit Gate (Go-Live Criteria):**
  - [ ] All F1–F10 acceptance criteria verified on staging & production.
  - [ ] Mobile Fast 4G LCP `< 3.0s` and zero console/hydration errors.
  - [ ] Owner confirms purity/certification/exchange claims match physical documents.
  - [ ] Call (`8010084418`), WhatsApp prefill, Directions pin, and Enquiry alerts verified end-to-end.

---

## Phase 2 — Content Depth, Conversion & Operations (Weeks 7–10)

**Goal:** Deepen organic search traffic, capture pre-scheduled showroom appointments, automate daily rate updates (if desired), and launch gold savings scheme lead generation.

| Workstream | Scope & PRD Mapping | Key Deliverables |
| :--- | :--- | :--- |
| **2.1 Jewellery Buying Guides (F11)** | PRD Section 5 (Could) & Section 6 (Phase 2) | Dedicated `/guides` hub in Marathi & English covering: *How to Verify BIS Hallmark (HUID)*, *Understanding Diamond 4Cs*, *How to Buy Gold & Understand Making Charges*, *Bridal Trousseau Checklist*. |
| **2.2 Showroom Appointment Booking (F12)** | PRD Section 5 (Could) | Slot-based booking form (date + morning/afternoon/evening showroom window + preferred jewellery category + bridal group size) with WhatsApp/calendar confirmation. |
| **2.3 Gold Savings Scheme Enquiry** | PRD Section 4 (Out of scope v1 → Phase 2) | Dedicated explanatory page for monthly gold savings plans (rules, maturity benefits, FAQ, legal disclaimers) + WhatsApp/callback lead capture (no online payment unless regulatory/payment gateway scope is approved separately). |
| **2.4 Automated Bullion Rate Sync** | PRD F8 Enhancement | Connect `/api/rates` or scheduled cron to an approved Indian bullion API / local Chhatrapati Sambhajinagar spread formula with manual override in `/admin` (replacing static seed/manual-only rates). |
| **2.5 Production Headless CMS (Optional)** | F10 Cloud Upgrade | Migrate local `seed.json` + `/api/admin/cms` overrides to Sanity Studio if multi-user remote editing on Vercel/serverless is needed. |

---

## Phase 3 — Growth, Personalization & Scale (Months 3–6+)

**Goal:** Respond to the first 90 days of analytics data (PRD Section 2 targets) and support showroom growth.

1. **90-Day KPI & Conversion Review:**
   - Measure against PRD targets: `150/mo` Directions + Call taps, `100/mo` WhatsApp + Enquiry leads, `2.5` pages/session on collections, `20` applicants per hiring drive, `+30%` GBP views/calls.
   - Optimize top-viewed collection filters and WhatsApp CTA copy based on click heatmaps/events.
2. **Optional Hindi (`hi`) Locale:**
   - Activate `/hi` routes using existing `next-intl` + `Noto Sans Devanagari` architecture if search/customer demand warrants it.
3. **"Shortlist for Showroom Visit" Tray (No Checkout):**
   - Allow bridal families to tap **"Save to Visit List"** across multiple Gold/Diamond/Bridal items (`localStorage`) and send the entire shortlisted set in one WhatsApp message before visiting Kalda Corner.
4. **WhatsApp Business API & Lightweight CRM:**
   - Transition form alerts from email/manual WhatsApp to automated WhatsApp Business template acknowledgements and lead status tracking.
5. **Multi-Branch & Full Catalogue Expansion:**
   - Extend `StoreLocation` schema from singleton to collection if new branches open beyond Kalda Corner.
   - Expand photo library beyond initial 60 designs with seasonal festival collections (Dhanteras, Akshaya Tritiya, Gudi Padwa, Wedding Season).
