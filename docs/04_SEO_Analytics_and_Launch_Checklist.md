# 04 — SEO, Analytics, Consent & Launch Checklist

**Project:** Namo Gold & Diamond Brand Website  
**Aligned With:** [PRD Sections 2 & 8](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_PRD.md) & [Launch Checklist](file:///d:/Projects/Namo%20Gold/Namo_Gold_Diamond_Content_and_Hiring_Kit.md#L63-L75)

---

## 1. Local & Technical SEO Specification

### 1.1 Structured Data (JSON-LD)
Render valid JSON-LD on every page (`JewelryStore` / `LocalBusiness`), plus `JobPosting` on active `/careers` roles.

```json
{
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  "name": "Namo Gold & Diamond",
  "description": "Purity & Surety — BIS hallmarked gold, certified diamond, bridal, silver, and coin jewellery showroom at Kalda Corner, Chhatrapati Sambhajinagar.",
  "url": "https://namogold.example.com",
  "telephone": "+91-8010084418",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Matrix Business Center, Shriram Chowk, Kalda Corner",
    "addressLocality": "Chhatrapati Sambhajinagar",
    "addressRegion": "MH",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "<TO_BE_CONFIRMED_FROM_GBP_PIN>",
    "longitude": "<TO_BE_CONFIRMED_FROM_GBP_PIN>"
  },
  "sameAs": [
    "<INSTAGRAM_URL>",
    "<FACEBOOK_URL>",
    "<GOOGLE_BUSINESS_PROFILE_URL>"
  ]
}
```
*(Update `url`, `openingHoursSpecification`, `geo`, and `sameAs` in Phase 0 once GBP and domain are confirmed.)*

### 1.2 Bilingual Meta & `hreflang` Strategy
- Emit `<link rel="alternate" hreflang="en-IN" href="..." />`, `<link rel="alternate" hreflang="mr-IN" href="..." />`, and `x-default`.
- **Target Local Keywords:**
  - English: `Jewellery showroom in Kalda Corner`, `BIS 916 gold jewellery Chhatrapati Sambhajinagar`, `Bridal gold & diamond jewellery Aurangabad / Chhatrapati Sambhajinagar`, `Namo Gold & Diamond`.
  - Marathi: `णमो गोल्ड & डायमंड`, `काल्डा कॉर्नर सोने दुकान`, `छत्रपती संभाजीनगर हॉलमार्क सोने`, `लग्नाचे दागिने`.
- **Google Business Profile (GBP) Consistency:** Name, Address, Phone (`8010084418`), and Reversed Logo on Royal Purple (`#612A92`) must match GBP, Instagram, Facebook, and website footer identically.

---

## 2. Analytics & Consent Specification

### 2.1 Consent Banner (PRD Section 8)
- **Rule:** GA4 (`gtag.js`) and Meta Pixel must **not** fire tracking cookies/events until the visitor clicks **Accept** on the consent banner (Google Consent Mode v2 default `analytics_storage: 'denied'`, `ad_storage: 'denied'`).
- **UI:** Compact Midnight Panel (`#2D1545`) bar with Lilac Line (`#B48CCC`) border, Cream text, `Accept` (Primary Gold button) and `Essential Only` (Secondary Gold-outline button). Must not obscure the Sticky Mobile Bar (`Call | WhatsApp | Directions`).

### 2.2 Event Taxonomy Mapped to PRD 90-Day KPIs

| PRD Goal & 90-Day Target | Event Name (GA4 + Meta) | Trigger & Required Parameters |
| :--- | :--- | :--- |
| **Drive showroom visits** (`150/mo`) | `tap_call` | Tap on any `tel:+918010084418` link (`location`: `sticky_bar`, `header`, `footer`, `store_page`, `careers`) |
| **Drive showroom visits** (`150/mo`) | `tap_directions` | Tap on Google Maps / Directions link (`location`: `sticky_bar`, `store_page`) |
| **Generate leads** (`100/mo`) | `click_whatsapp` | Tap on any WhatsApp CTA (`context`: `product_card`, `sticky_bar`, `careers`, `store_page`; `product_sku`, `category`) |
| **Generate leads** (`100/mo`) | `submit_enquiry` | Successful `/api/enquiry` response (`interest`, `locale`) |
| **Build trust** (`2.5 pages/session`) | `view_collection` | View of `/collections/[slug]` (`category`, `locale`) |
| **Support hiring** (`20/drive`) | `submit_career_application` | Successful `/api/careers` submission or career WhatsApp/Call tap (`role`, `apply_method`) |
| **Engagement** | `toggle_language` | Language switch (`from_locale`, `to_locale`) |

---

## 3. Pre-Launch & Go-Live QA Runbook (Week 6)

### 3.1 Visual & Accessibility QA
- [ ] Verify exact hex colours (`#612A92`, `#441B5D`, `#2D1545`, `#442C6C`, `#F4CC6C`, `#CC9C44`, `#B47C14`, `#FCE4B4`, `#F4E4FC`, `#B48CCC`, `#8A5F0A`).
- [ ] Confirm **zero** gold body text appears on white backgrounds.
- [ ] Confirm logo clears minimum width rules (`>= 120px` full lockup, gem+ring icon only below `120px`, tagline omitted below `160px`) and has `N`-height clear space.
- [ ] Verify Marathi Devanagari rendering (`Noto Sans Devanagari`, `1.7` line height, zero clipped matras/ligatures).
- [ ] Verify all product images are `4:5` WebP/AVIF and no fixed product prices are rendered anywhere.

### 3.2 Functional & Device QA
- [ ] Test **Sticky Mobile Bar** (`Call`, `WhatsApp`, `Directions`) on Android Chrome (360px & 412px) and iOS Safari (375px & 430px), confirming no overlap with consent banner or footer.
- [ ] Test WhatsApp prefill links from 3 different product cards (both English and Marathi) on mobile WhatsApp app & WhatsApp Web.
- [ ] Submit Enquiry Form & Career Application Form with valid and invalid inputs; verify manager notification arrives within 60 seconds.
- [ ] Verify Daily Gold Rate widget displays updated values and gracefully switches to *"Call 8010084418"* when timestamp is simulated `> 36 hours` old.
- [ ] Verify CMS staff workflow: hide a product → webhook triggers → product disappears from live site within seconds.

### 3.3 Performance, SEO & Security QA
- [ ] Lighthouse Mobile (Simulated Fast 4G): **Performance >= 90**, **LCP < 3.0s**, **Accessibility >= 95**, **SEO >= 95**.
- [ ] Validate JSON-LD via Google Rich Results Test (`JewelryStore`, `JobPosting`).
- [ ] Confirm `/sitemap.xml` and `/robots.txt` return `200 OK` and include both `/mr` and `/en` routes.
- [ ] Verify HTTPS redirect, security headers (`CSP`, `X-Frame-Options`, `Referrer-Policy`), and Turnstile spam protection.

### 3.4 Launch-Day & Post-Launch Checks
- [ ] Cut over DNS & verify SSL certificate issuance.
- [ ] Submit `sitemap.xml` in Google Search Console.
- [ ] Update Google Business Profile, Instagram bio, and Facebook page with live website URL.
- [ ] Print/generate QR code pointing to `https://<domain>/careers` (with `?utm_source=walkin_poster&utm_medium=qr`) for the showroom hiring poster.
- [ ] **Day 30 Review:** Audit GA4/GBP metrics against PRD Section 2 baseline targets and calibrate 90-day goals with the owner.
