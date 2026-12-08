# VLegal Content Extraction & Audit Report

**Audit Date:** 7 December 2026  
**Sources Audited:** `https://www.vlegal.ae/` (primary source of truth) and `https://vlegal-amber.vercel.app/` (prior redesign prototype)

---

## 1. Live URL & Navigation Inventory (`vlegal.ae`)

| Route | HTTP Status | Purpose | Action in Redesign |
| :--- | :--- | :--- | :--- |
| `/` | `200` | Homepage | Replaced with refined VLegal homepage |
| `/about-us/` | `200` | Firm intro, 5 transactions, Ashok & Saeed Mulla profiles | Linked for `Discover VLegal` & Footer `About VLegal`; extracted to `src/data/team.js` & `src/data/caseStudies.js` |
| `/who-we-serve/` | `200` | 5 client segments + client charter copy | Linked for `Explore Our Expertise`; extracted to `src/data/services.js` |
| `/corporate-legal-advisory/` | `200` | Entity formation, SHAs, governance | Mapped under Category `01` in `src/data/services.js` |
| `/mergers-acquisitions/` | `200` | M&A planning, data rooms, SPAs, post-deal integration | Mapped under Category `01` in `src/data/services.js` |
| `/dispute-resolution-legal-representation/` | `200` | Contractual & shareholder dispute resolution | Mapped under Category `02` in `src/data/services.js` |
| `/real-estate-construction-law/` | `200` | FIDIC, RERA, off-plan SPAs, tenancy mediation | Mapped under Category `03` in `src/data/services.js` |
| `/aviation-law-compliance/` | `200` | Aircraft leasing, GCAA, liability, commercial UAV | Mapped under Category `04` in `src/data/services.js` |
| `/insurance-product-liability-law/` | `200` | Coverage enforcement, claim recovery, indemnities | Mapped under Category `04` in `src/data/services.js` |
| `/fintech-law-regulatory-compliance/` | `200` | VARA / FSRA / DFSA licensing, SAFEs, ESOPs, Web3 | Mapped under Category `05` in `src/data/services.js` |
| `/intellectual-property-al-legal-advisor/` | `200` | AI copyright, metaverse licensing, trademarks (typo `al` preserved in live URL) | Mapped under Category `05` in `src/data/services.js` |
| `/news/` | `200` | Sachin Pilot award feature (links to DNA India) | Linked for `Insights` |
| `/blogs/` | `200` | `Dubai Law and Acts: An Overview` (stub post) | Preserved in `docs/content-audit.md` |
| `/contact-us/` | `200` | Consultation form, Dubai & Fujairah addresses, emails, phone | Linked for `Book a Consultation` & Footer `Contact` |
| `/disclaimer/` | `200` | Regulatory scope & no-automatic-relationship legal notice | Linked in Footer & adapted in Privacy Notice modal |
| `/case-studies/`, `/privacy-policy/`, `/terms-and-conditions/` | `404` | Broken routes tested during crawl | Not migrated; replaced with interactive Case Brief drawer & Privacy Notice modal |
| `#` Footer Links (`Terms`, `Privacy`, `FAQ`, `Facebook`, `Twitter`, `Instagram`, `LinkedIn`) | Dead `#` anchors | Empty placeholders on live `vlegal.ae` | Replaced with verified LinkedIn, Instagram, and modal Privacy & Engagement Notice |

---

## 2. Issues Identified on Existing Sites (Not Migrated)

1. **`vlegal.ae` Homepage Service Copy Duplication:** Under "Intellectual Property & AI Legal Advisory" on the live homepage, the summary accidentally repeats Aviation Law copy ("Our aviation practice delivers..."). Corrected using the genuine IP & AI page bullet copy on `/intellectual-property-al-legal-advisor/`.
2. **`vlegal.ae` Address Link Bug:** The Dubai office address link in the footer of `vlegal.ae` incorrectly points to `tel:+971563371855`. Treated as plain verified address text in `src/data/contact.js`.
3. **`vlegal.ae` Testimonials & Google Business Check:** Live slider quotes attributed to `Sarah Smith`, `David Lee`, and `Emma Brown` lack verified case links, and slide 4 renders inconsistent dual attribution (`Emma Brown` alongside `Sophia Patel`). Additionally, Google search verified no standalone public Google Business Profile with client reviews for `Vishal Tinani Legal Consultants` / `V Legal` in Dubai. All 4 verbatim quotes are quarantined in `src/data/testimonials.js` (`approvedForPublicDisplay: false`), and `ClientPerspectives` hides itself cleanly on the public homepage until authentic quotes are confirmed (reviewable via `/?previewTestimonials=true`).
4. **`vlegal-amber.vercel.app` Unverified Prototype Content:** Contains fake CTA URLs (`https://forms.gle/fake-legal-contact-form`), third-party stock news thumbnails (`analyticsinsight`), generic 3-word descriptions, and mismatched `Dubai, DIFC, and Abu Dhabi` office claims vs. the verified `Dubai & Fujairah` addresses on `vlegal.ae/contact-us/`. None of those unverified items were migrated.

---

## 3. Monetary Value Quarantine Policy

Per Vishal Tinani's direct feedback not to frame VLegal around monetary figures:

- **`AED 55M+` / `Rs 140 crore`** (Diamond & gold consignment dispute before Dubai Courts): Removed from hero and suppressed from homepage Story 03 public copy; preserved only in `internalMonetaryReference` inside `src/data/caseStudies.js`.
- **`AED 10.8M`** (Embezzlement claim dismissal in restaurant investment dispute): Removed from hero and suppressed from homepage Story 02 public copy; preserved in `internalMonetaryReference`.
- **`USD 45M` / `USD 45M+ AUM` / `USD 3.5M`** (About Us & Homepage transactions): Preserved in `archivedCaseStudies` with `showMonetaryPublicly: false` and `requiresClientApproval: true`.

---

## 4. Client Sign-Off Checklist (Action Items Needed Before Dedicated Pages & Production Launch)

1. **Client Testimonials & Google Reviews Approval:** Confirm which extracted quotes (including resolving the `Emma Brown` / `Sophia Patel` attribution mismatch) or supply 2 to 4 genuine client-approved testimonials (or official Google Business Place reviews) to set `approvedForPublicDisplay: true` in `src/data/testimonials.js` and reveal the live carousel.
2. **Team Bios & Portraits:** Confirm surname, title, bio, and portrait approval for **Ashok** and verify the role/bio for **Saeed Mulla** found in `vlegal.ae/about-us/` assets (`src/data/team.js`).
3. **Diamond Dispute Counsel Wording:** Confirm exact public phrasing of VLegal's / Vishal's counsel role for the dedicated Case Outcomes page (`src/data/caseStudies.js`).
4. **Dedicated Privacy Policy & Terms URLs:** Provide final approved Privacy Policy and Terms & Conditions text or publish `/privacy-policy/` and `/terms-and-conditions/` on the domain (currently returning `404` on `vlegal.ae`).
5. **Corporate Social Links:** Confirm whether VLegal has dedicated firm social handles beyond Vishal's personal LinkedIn and Instagram (`src/data/contact.js`).
6. **Illustrative Architectural Imagery:** Confirm acceptance of the three heritage-olive graded architectural studies under `public/images/editorial/` (`impact-humanitarian.webp`, `impact-dispute.webp`, `impact-commercial.webp`) and supporting architectural backdrops in `public/images/hero/` (or provide commissioned firm photography).
