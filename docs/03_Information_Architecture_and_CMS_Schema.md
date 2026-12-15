# 03 — Information Architecture, Page Specs & CMS Schema

**Project:** Namo Gold & Diamond Brand Website  
**Based On:** [PRD Sections 4–6](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_PRD.md#L39-L93) & [Brand & Design System](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_Brand_and_Design_System.md)

---

## 1. Site Map & Route Architecture

All user-facing routes support localized paths (`/mr/...` and `/en/...`).

| Route (`/[locale]/...`) | Page Name | PRD Ref | Phase | Primary Goal |
| :--- | :--- | :--- | :--- | :--- |
| `/` | **Home** | F1, F8 | v1 | Establish trust (`Purity & Surety`), show daily rates, route to collections & showroom |
| `/collections` | **Collections Overview** | F2 | v1 | Showcase 5 core categories (Gold, Diamond, Bridal, Silver, Coins) |
| `/collections/[slug]` | **Collection Category** | F2, F3 | v1 | Browse designs by purity/weight range and trigger prefilled WhatsApp enquiries |
| `/why-namo` | **Why Namo** | Sitemap #3 | v1 | Present BIS hallmark, diamond certification proof, exchange & buyback policies |
| `/store` | **Store & Contact** | F5, F6 | v1 | Drive showroom visits (map, hours, landmark, parking) & capture enquiry leads |
| `/admin` | **Staff CMS Console** | F8, F10 | v1 | Update daily gold/silver rates, add designs, and show/hide products |
| `/guides` & `/guides/[slug]` | **Buying Guides** | F11 | Phase 2 | Educate buyers on BIS Hallmark, Diamond 4Cs, and buying gold |
| `/appointments` | **Book Showroom Visit** | F12 | Phase 2 | Schedule dedicated bridal/family showroom consultation slots |
| `/savings-scheme` | **Gold Savings Scheme** | Scope P2 | Phase 2 | Explain monthly gold plans & capture callback enquiries |

*(Note: `/careers` was removed from the active website scope.)*

---

## 2. Page-by-Page Wireframe & Section Specifications

### 2.1 Global Chrome (All Pages)
- **Top Navigation (Slim `#441B5D` Ribbon + Solid `#FFFFFF` Bar):**
  - Left: Crisp uncompressed white-background Namo logo (`namo-logo-white.png`).
  - Center/Right: Links (`Home`, `Collections`, `Why Namo`, `Store & Contact`) + Language Toggle (`मराठी | EN`) + Primary Gold CTA (`Visit Showroom`).
- **Sticky Mobile Bar (`< 768px`, `Deep Purple #441B5D`):**
  - 3 equal-width actions (`>= 60px` height): **Call** (`8010084418`), **WhatsApp** (with `#25D366` `FaWhatsapp` badge on gold), **Directions**.
- **Footer (`Solid #622993` matching `namo-logo-purple.png`):**
  - Uncompressed purple brand logo + quick links + collection links.
  - **Mandatory Footer Strip (`#2D1545`):**
    1. Phone (`8010084418`) with `midnightGold` medallion phone icon
    2. Thin gold divider (`#CC9C44`)
    3. Full address: `Matrix Business Center, Shriram Chowk, Kalda Corner, Chhatrapati Sambhajinagar`

### 2.2 Home Page (`/[locale]`) — F1, F8
1. **Hero Section:** Velvet purple gradient mesh (`HeroLuxuryBackdrop`) with concentric gold arch behind `hero-bridal-showcase.jpg`, Cream (`#FCE4B4`) headline, `Purity & Surety` badge, dual CTAs: Primary Gold (`Explore Collections`) + Secondary Gold-outline (`Visit Showroom`). *(WhatsApp CTA removed from Hero per design refinement.)*
2. **Daily Gold & Silver Rate Bar (F8):** Midnight Panel (`#2D1545`) strip showing 24K, 22K, 18K, and Silver rates + timestamp + disclaimer, with a `> 36h` staleness fallback to calling `8010084418` (manual CMS updates in v1; live market API sync deferred to Phase 2).
3. **Purity & Surety Pillars (White Editorial Section):** Crisp `#FFFFFF` lattice (`IvoryLatticeBackdrop`), Indigo `#442C6C` headings, Dark Gold `#8A5F0A` eyebrows, and `royalGold` circular medallion icons linking to `/why-namo`.
4. **Featured Collections Grid (Deep Purple):** 5 category cards (`Gold`, `Diamond`, `Bridal`, `Coins`, `Silver`) with studio photography and category links.
5. **Featured Designs Gallery (White Editorial Section):** Midnight Panel product cards with `4:5` photography, purity/weight metadata, and prefilled WhatsApp CTAs.
6. **Showroom Spotlight:** Balanced 2-column card with `showroom-editorial.jpg`, Kalda Corner address, Directions, Call `8010084418`, and WhatsApp actions.

### 2.3 Collections & Category Pages (`/[locale]/collections/[slug]`) — F2, F3
1. **Category Header:** Gold eyebrow (`COLLECTION`), Cream H2 (`Gold Jewellery` / `सुवर्ण दागिने`), short trust note (e.g., BIS 916 Hallmarked).
2. **Filter Bar (Client-side instant filter, URL-synced):**
   - Purity filter (`All`, `22K (916)`, `24K (999)`, `18K`, `925 Silver`, `VVS-EF Diamond`)
   - Weight band filter (`Under 5g`, `5g–15g`, `15g–30g`, `30g+ Bridal`)
   - Sub-type filter (`Necklace`, `Bangles`, `Rings`, `Earrings`, `Mangalsutra`, `Coins/Bars`)
3. **Product Grid (2 cols mobile, 3–4 cols desktop):**
   - **Product Card Spec:** Midnight Panel (`#2D1545`), `16px` radius, `1px` Lilac Line (`#B48CCC`) border, `4:5` WebP image, eyebrow (`22K • 12–16g`), H3 Design Name (`#FCE4B4`), and Gold **Enquire on WhatsApp** button (with green WhatsApp icon) prefilled with product name, purity, weight range, and URL.
   - **Strict Rule:** Zero price tags displayed; weight range & purity only.

### 2.4 Why Namo (`/[locale]/why-namo`)
1. **The Purity & Surety Promise:** Brand story & family-first ethos.
2. **Hallmark & Certification Proof:** Visual explanation of BIS HUID / diamond lab certificates + downloadable/viewable proof thumbnails sourced from `TrustDocument` CMS entries.
3. **Transparent Pricing, Exchange & Buyback Policy:** Clear accordion/cards explaining making charges, old gold exchange purity testing, and buyback terms.

### 2.5 Store & Contact (`/[locale]/store`) — F5, F6
1. **Showroom Info Card:** Address (`Matrix Business Center, Shriram Chowk, Kalda Corner, Chhatrapati Sambhajinagar`), Hours (client-supplied), Landmark & Parking notes, Direct Call (`8010084418`), WhatsApp, and "Open in Google Maps" button.
2. **Interactive Map:** Lazy-loaded Google Maps embed (loaded on scroll/click to protect `< 3s` 4G initial load).
3. **Showroom Visit / Design Enquiry Form (F6):** Name, Phone, Interest (`Gold`, `Diamond`, `Bridal`, `Coins`, `Silver`, `General`), Preferred Visit Date, Notes → validates and sends alert to showroom team.

### 2.6 Staff CMS Console (`/[locale]/admin`) — F8, F10
- **Daily Gold & Silver Rates:** Edit 24K, 22K, 18K, and Silver rates and toggle visibility (`POST /api/admin/cms`).
- **Catalogue Manager:** Add new bilingual designs (SKU, EN/MR name, category, purity, weight range, weight bucket) and show/hide existing items without developer assistance.

*(Note: Careers section removed from website v1.)*

---

## 3. CMS Content Model & Schema Specification (Sanity / Headless CMS)

Every schema supports bilingual strings using a reusable `localizedString` / `localizedText` object:
```ts
type LocalizedString = { mr: string; en: string; hi?: string };
type LocalizedText   = { mr: string; en: string; hi?: string };
```

### 3.1 `siteSettings` (Singleton)
| Field | Type | Required | Validation / Notes |
| :--- | :--- | :--- | :--- |
| `brandName` | `LocalizedString` | Yes | `"Namo Gold & Diamond"` / `"णमो गोल्ड & डायमंड"` |
| `tagline` | `LocalizedString` | Yes | `"Purity & Surety"` |
| `phone` | `string` | Yes | `"8010084418"` |
| `whatsappNumber` | `string` | Yes | `"918010084418"` (E.164 without `+` for `wa.me`) |
| `address` | `LocalizedText` | Yes | `"Matrix Business Center, Shriram Chowk, Kalda Corner, Chhatrapati Sambhajinagar"` |
| `landmarkAndParking` | `LocalizedText` | Yes | Shown on Store page |
| `googleMapsUrl` | `url` | Yes | Direct pin link for Directions CTA |
| `googleMapsEmbedUrl` | `url` | Yes | Iframe embed URL for `/store` |
| `storeHours` | `array<{ days: LocalizedString, hours: string }>` | Yes | e.g., Tue–Sun 10:30 AM – 8:30 PM |
| `socialLinks` | `{ instagram?: url, facebook?: url, googleBusinessProfile?: url }` | No | Linked in footer & JSON-LD `sameAs` |

### 3.2 `goldRate` (Singleton — F8)
| Field | Type | Required | Validation / Notes |
| :--- | :--- | :--- | :--- |
| `isVisible` | `boolean` | Yes | Allows hiding widget if rate source not yet approved |
| `rate24kPer10g` | `number` | Yes | Positive integer (INR) |
| `rate22kPer10g` | `number` | Yes | Positive integer (INR) |
| `rate18kPer10g` | `number` | No | Optional INR |
| `silverRatePerKg` | `number` | No | Optional INR |
| `updatedAt` | `datetime` | Yes | Auto-stamped on publish; triggers `> 36h` staleness fallback |
| `disclaimer` | `LocalizedString` | Yes | *"Indicative showroom rates; making charges & GST extra."* |

### 3.3 `collection` (Document — F2)
| Field | Type | Required | Validation / Notes |
| :--- | :--- | :--- | :--- |
| `title` | `LocalizedString` | Yes | Gold, Diamond, Bridal, Silver, Coins |
| `slug` | `slug` | Yes | Unique (`gold`, `diamond`, `bridal`, `silver`, `coins`) |
| `description` | `LocalizedText` | Yes | Shown in category header |
| `coverImage` | `image` | Yes | `4:5` crop hotspot, dark purple/soft-gold studio style |
| `sortOrder` | `number` | Yes | Controls display order across Home & Nav |
| `isVisible` | `boolean` | Yes | Toggle without deleting |

### 3.4 `product` (Document — F3, F10)
| Field | Type | Required | Validation / Notes |
| :--- | :--- | :--- | :--- |
| `name` | `LocalizedString` | Yes | e.g., *"Kundan Bridal Haar"* / *"कुंदन ब्रायडल हार"* |
| `sku` | `string` | Yes | Internal showroom code (e.g., `NGD-BR-014`) for staff lookup on WhatsApp |
| `slug` | `slug` | Yes | Unique per product |
| `collection` | `reference(collection)` | Yes | Gold, Diamond, Bridal, Silver, or Coins |
| `subType` | `string` | No | Necklace, Ring, Bangle, Mangalsutra, Coin, etc. |
| `images` | `array<image>` | Yes (min 1) | `4:5` aspect recommended; served as WebP |
| `purity` | `string` | Yes | e.g., `22K (916) Hallmarked`, `24K (999)`, `18K IGI Diamond`, `925 Silver` |
| `weightRange` | `string` | Yes | e.g., `24g – 28g` (never fixed price) |
| `weightBucket` | `string` | Yes | `under-5g`, `5-15g`, `15-30g`, `30g-plus` (for filtering) |
| `linkedTrustDoc` | `reference(trustDocument)` | Conditional | Required if `purity` includes `Hallmarked` or `Certified` |
| `isFeatured` | `boolean` | Yes | Surfaces on Home page |
| `isPublished` | `boolean` | Yes | Staff hide/show toggle (F10) |

### 3.5 `trustDocument` (Document)
| Field | Type | Required | Validation / Notes |
| :--- | :--- | :--- | :--- |
| `title` | `LocalizedString` | Yes | e.g., *"BIS Hallmark Assurance"*, *"Diamond Lab Certification"*, *"Exchange & Buyback Policy"* |
| `category` | `string` | Yes | `hallmark`, `certification`, `exchange`, `making_charges` |
| `summary` | `LocalizedText` | Yes | Plain-language promise (no banned superlatives) |
| `documentFile` | `file` (PDF/Image) | No | Client-supplied certificate/policy proof |
| `verifiedByOwner` | `boolean` | Yes | Must be `true` before publishing on `/why-namo` |

### 3.6 `jobOpening` (Document — F7)
| Field | Type | Required | Validation / Notes |
| :--- | :--- | :--- | :--- |
| `title` | `LocalizedString` | Yes | e.g., `Cashier` / `Sales Executive` |
| `slug` | `slug` | Yes | Unique |
| `minExperience` | `LocalizedString` | Yes | e.g., `Minimum 2 years experience` (per Content Kit Fix 3 — confirm Cashier with owner) |
| `eligibility` | `LocalizedString` | Yes | `Male and female candidates can apply` |
| `isWalkInActive` | `boolean` | Yes | Displays walk-in date, time, and bring-list banner |
| `walkInDateTime` | `LocalizedString` | Conditional | Required if `isWalkInActive` is `true` |
| `documentsToBring` | `LocalizedString` | Conditional | `Resume, ID proof, passport photo` |
| `isOpen` | `boolean` | Yes | Toggle closed roles off the Careers page |

### 3.7 `enquirySubmission` & `jobApplication` (Server-Stored Leads)
- **`enquirySubmission`:** `name`, `phone`, `interest`, `preferredVisitDate`, `productRef` (optional), `locale`, `createdAt`, `status` (`new` | `contacted` | `visited`).
- **`jobApplication`:** `roleRef`, `candidateName`, `phone`, `experienceYears`, `resumeAssetUrl` (private storage), `locale`, `createdAt`, `status`.
