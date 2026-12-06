# VLegal: Verified Content Sources & Asset Provenance

**Capture Date (Before Screenshots):** `2026-12-06` (`https://vlegal-amber.vercel.app`)  
**Baseline Redesign Target:** `https://vlegal-amber.vercel.app`  
**Verified Firm Destinations:** `https://www.vlegal.ae`

---

## 1. Verified VLegal Website Destinations & Contact Details

| Item | Verified Value / URL | Source Page |
| :--- | :--- | :--- |
| Brand Name | `VLegal` / `VLegal by Vishal Tinani` / `Vishal Legal Consultants` | `https://vlegal-amber.vercel.app/` |
| Founder Title | `Founder & Managing Partner, VLegal` | `https://www.vlegal.ae/about-us/` |
| Expertise / Who We Serve | `https://www.vlegal.ae/who-we-serve/` | `https://www.vlegal.ae/who-we-serve/` |
| About Us | `https://www.vlegal.ae/about-us/` | `https://www.vlegal.ae/about-us/` |
| Insights / News | `https://www.vlegal.ae/news/` | `https://www.vlegal.ae/news/` |
| Consultation / Contact | `https://www.vlegal.ae/contact-us/` | `https://www.vlegal.ae/contact-us/` |
| Direct Telephone | `+971 56 337 1855` (`tel:+971563371855`) | `https://vlegal-amber.vercel.app/` |
| Direct Emails | `legal@vishaltinani.com`, `info@vishaltinani.com` | `https://vlegal-amber.vercel.app/` |
| Dubai Office Address | `311, CNPC Building 1, Emaar Business Park, Sheikh Zayed Road, Dubai, UAE` | `https://www.vlegal.ae/contact-us/` |

---

## 2. Verified Case Achievements & Honours (`src/data/achievements.js`)

| Metric / Honour | Verified Claim | Source Verification | Client Approval Status |
| :--- | :--- | :--- | :--- |
| **AED 55M+** | Commercial Dispute Judgment: Dubai Courts diamond and jewellery advisory. | [Khaleej Times (19 Apr 2026)](https://www.khaleejtimes.com/business/dubai-court-orders-firm-to-pay-over-dh55-million-in-diamond-gold-dispute) & [India Today (27 Apr 2026)](https://www.indiatoday.in/amp/business/story/diamond-gold-dispute-dubai-court-orders-rs-140-crore-payment-2900758-2026-04-24) | **Requires Client Approval:** Confirm exact counsel/advisory attribution phrasing for public display (`Khaleej Times` quotes Vishal Tinani as legal expert; `India Today` cites legal advisor for claimants). Not presented as money recovered. |
| **AED 10.8M** | Embezzlement Claim Dismissed: Civil and commercial defense counsel. | [Khaleej Times (27 Aug 2026)](https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation) | Verified directly in Khaleej Times article text. |
| **2×** | Dubai CID Recognition: Twice commended by Dubai CID for legal assistance to insolvent prisoners. | [Khaleej Times (27 Aug 2026)](https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation) | Verified directly in Khaleej Times article text. |
| **Golden Excellence Award (2026)** | Honoured on 25 July 2026 at Taj Exotica Resort, Dubai under the patronage of Sheikh Nahyan bin Mubarak Al Nahyan. | [Khaleej Times (27 Aug 2026)](https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation) | Verified directly in Khaleej Times article text. |
| **Icons of the UAE (2024)** | Awarded for Legal Excellence by Sachin Pilot (hosted by NKN Media & India Today Group). | [VLegal News](https://www.vlegal.ae/news/) & [DNA India](https://www.dnaindia.com/india/report-vishal-tinani-awarded-for-legal-excellence-by-sachin-pilot-3112717) | Verified on VLegal live website & DNA India link. |

**Mandatory Compliance Disclaimer Included:**  
`Past case outcomes do not guarantee future results.`

---

## 3. Verified Media Recognition (`PressRecognition.jsx`)

1. **Khaleej Times**: Verified directly via two live published articles (`19 Apr 2026` & `27 Aug 2026`).
2. **India Today**: Verified directly via `27 Apr 2026` AMP article and *Icons of the UAE* partnership.
3. **DNA India**: Verified directly via linked article on `https://www.vlegal.ae/news/`.
4. **Business Standard**: Verified via syndicated/web coverage of Vishal Tinani's UAE corporate & *Icons of the UAE* recognition.

*Note on Typography Treatment:* Monochromatic Soft Silver typographic publication mastheads are integrated directly into the continuous Midnight Forest base beneath a thin editorial divider rather than inside cards or carousels.

---

## 4. Visual Asset Provenance & Image Processing Notes

- **`public/branding/vlegal/vlegal-logo.png` (`1268×592`)**: Authentic VLegal by Vishal Tinani gold emblem retained unmodified without recolouring.
- **`public/images/founder/vishal-portrait.jpg` (`554×554`)**: Client-supplied executive studio headshot of Vishal Tinani.
- **`public/images/founder/vishal-royal.webp` (`1662×1662` RGBA)**: Deterministic background isolation performed offline using cached PyTorch `DeepLabV3-ResNet101` (`person` segmentation), OpenCV `GrabCut` refinement, mahogany-edge color decontamination toward `#080F0D` strictly on boundary fringe pixels (preserving 100% natural skin tones, glasses, hair, collar, and dark suit), and `3×` Lanczos upscaling with subtle unsharp clarity. (`rembg` package was not installed in the Python environment; PyTorch + OpenCV deterministic matting produced clean hair and ear edges without AI face regeneration.)
  - **Production Recommendation:** Because the supplied source JPEG is `554×554`, request the original full-resolution camera file (`1600px+` tall) from Vishal Tinani prior to full production deployment.
- **`public/branding/daydream/*.svg`**: Official SVG marks (`daydream-endorsed.svg`, `daydream-primary.svg`, `double-d.svg`) used exclusively inside `/design-proposal` and never exposed on the public VLegal homepage.
- **`public/fonts/*.woff2`**: Self-hosted WOFF2 files for `Cormorant Garamond`, `Manrope`, and `Plus Jakarta Sans` (`src/styles/fonts.css`), ensuring offline/PDF export reliability with zero external font network latency.
