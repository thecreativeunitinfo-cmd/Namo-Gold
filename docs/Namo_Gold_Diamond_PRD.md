**NAMO GOLD & DIAMOND**

Website PRD

Product requirements \| Draft v0.1 \| 15 Dec 2026

> **Assumption:** the brief did not say what the PRD is for, so this covers a brand website for the showroom: catalogue and enquiry led, no online checkout in v1. If you meant an app or an e-commerce store, tell us and we will rework it.

# 1. Overview

Namo Gold & Diamond is a jewellery showroom in Chhatrapati Sambhajinagar (Matrix Business Center, Shriram Chowk, Kalda Corner). The brand promise is **Purity & Surety**. The website has one job: make a first-time visitor trust the brand enough to walk into the showroom or message on WhatsApp.

# 2. Goals and success metrics

| **Goal**              | **Metric**                                   | **Starting target (90 days)** |
|-----------------------|----------------------------------------------|-------------------------------|
| Drive showroom visits | Directions taps and call taps                | 150 per month                 |
| Generate leads        | WhatsApp clicks and enquiry form submissions | 100 per month                 |
| Build trust           | Pages per session on collection pages        | 2.5 pages                     |
| Support hiring        | Applications from careers page               | 20 per hiring drive           |
| Local discovery       | Google Business Profile views and calls      | Baseline, then +30%           |

*Targets are proposals to confirm with the owner after the first month of real data.*

# 3. Target users

- **Bridal and wedding families:** large budgets, decide as a group, want trust, hallmark assurance and variety.

- **Festive and gifting buyers:** Dhanteras, Akshaya Tritiya, anniversaries. Want to see designs and a price range before visiting.

- **Investment buyers:** coins, bars, plain gold. Care about purity, making charges and exchange clarity.

- **Diamond shoppers:** engagement and anniversary buyers. Care about certification and design.

- **Job seekers:** cashier and sales executive candidates, as in the current walk-in drive.

Languages: Marathi and English, Hindi optional. Expect mostly mobile traffic.

# 4. Scope

## In scope (v1)

- Home, collections, why Namo, store and contact, careers

- Catalogue browsing with enquiry, no cart

- Call, WhatsApp and directions on every page

- Gold rate widget, if a reliable source is agreed

- Basic SEO and Google Business Profile linkage

## Out of scope (v1)

- Online payments and checkout

- Customer accounts and loyalty

- Gold savings scheme enrolment (phase 2)

- Native mobile app

# 5. Functional requirements

| **ID** | **Requirement**                                                                                      | **Priority** |
|--------|------------------------------------------------------------------------------------------------------|--------------|
| F1     | Home page: hero, Purity & Surety promise, featured collections, store CTA                            | Must         |
| F2     | Collection pages: Gold, Diamond, Bridal, Silver and Coins (editable list)                            | Must         |
| F3     | Product card: photo, weight range, purity, Enquire on WhatsApp button prefilled with the design name | Must         |
| F4     | Sticky mobile bar: Call, WhatsApp, Directions                                                        | Must         |
| F5     | Store page: map, hours, landmark and parking notes                                                   | Must         |
| F6     | Enquiry form: name, phone, interest, preferred visit date                                            | Must         |
| F7     | Careers page with open roles and apply by call, WhatsApp or form                                     | Should       |
| F8     | Daily gold and silver rate widget                                                                    | Should       |
| F9     | Marathi and English language toggle                                                                  | Should       |
| F10    | Simple admin so staff can add or hide products without a developer                                   | Should       |
| F11    | Guides section: hallmark, diamond 4Cs, how to buy gold                                               | Could        |
| F12    | Book a showroom appointment slot                                                                     | Could        |

# 6. Site map

1.  Home

2.  Collections: Gold, Diamond, Bridal, Coins and Silver

3.  Why Namo: purity promise, hallmark, certification, exchange and buyback policy

4.  Store and Contact

5.  Careers

6.  Guides (phase 2)

# 7. Content the client must supply

- Original logo files (SVG, or PNG with transparent background). The files received so far are small screenshots.

- 40 to 60 product photos on a consistent background

- Hallmark and certification details that can be stated publicly, with documents

- Making charge, exchange and buyback policy wording

- Store hours, owner or manager introduction, showroom photos

- The public phone and WhatsApp number (the hiring poster shows 8010084418)

# 8. Non-functional requirements

- Mobile first, under 3 seconds to useful content on 4G

- Images compressed and served as WebP

- Gold text only on dark purple, never on white (see the Brand and Design System doc for contrast ratios)

- LocalBusiness and JewelryStore schema markup

- Consent notice if analytics or Meta Pixel are used

# 9. Suggested stack

WordPress with a lightweight theme and a product post type is the fastest route for a local retailer. Next.js with a headless CMS is the alternative if the team wants more control. Analytics through GA4 and Meta Pixel for TCU-run ads.

# 10. Milestones

| **Week** | **Deliverable**                                  |
|----------|--------------------------------------------------|
| 1        | Content collection, logo files, sitemap sign-off |
| 2        | Design system and homepage design                |
| 3        | Inner page designs and owner review              |
| 4 to 5   | Development and catalogue upload                 |
| 6        | Testing, SEO setup, launch                       |

# 11. Risks

- Product photography not ready, delaying collection pages

- Gold prices change daily: show weight and purity on product pages, not price

- Purity or certification claims must be backed by documents before publishing

# 12. Open questions

7.  Is this PRD for a website, or an app or e-commerce store?

8.  Is Kalda Corner the only branch?

9.  Is there an existing website, Instagram page or Google Business Profile?

10. Are gold savings schemes offered?

11. Which languages are needed at launch?
