# VLegal URL Migration & Redirect Map

- **Canonical Production Domain**: `https://www.vlegal.ae`
- **Apex Redirect**: `https://vlegal.ae/*` -> `https://www.vlegal.ae/$1` (`301` Permanent)
- **URL Style**: `cleanUrls: true`, `trailingSlash: false` (enforced via `vercel.json`)
- **Configuration File**: [vercel.json](file:///c:/Work/Projects/CB_Client_Websites/Frontend/VLegal/vercel.json)

## 1. Legacy WordPress (`vlegal.ae`) to Canonical Redirects (HTTP 301)

Every legacy page and typo URL observed on the production WordPress site is permanently redirected (`"permanent": true` -> HTTP 301/308) to its closest thematic canonical destination on the new platform.

| Legacy URL Path | Canonical Destination | Intent / Reason |
| --- | --- | --- |
| `/` | `/` | Preserves root authority with full SSR content & `@graph` schema |
| `/about-us`, `/about-us/` | `/about-vlegal/vishal-tinani` | Routes founder and firm background equity directly to Vishal Tinani's E-E-A-T profile |
| `/who-we-serve`, `/who-we-serve/` | `/expertise` | Maps client-segment directory directly to `/expertise#vlegal-who-we-serve-heading` section |
| `/our-services`, `/our-services/` | `/expertise` | Consolidates general services index queries |
| `/services`, `/services/` | `/expertise` | Consolidates standard services path queries |
| `/contact-us`, `/contact-us/` | `/#consultation` | Routes direct enquiry intent to contact details & centralised `mailto:` flow |
| `/blogs`, `/blogs/` | `/impact` | Consolidates editorial matter coverage to the Our Impact archive |
| `/news`, `/news/` | `/#recognition` | Directs media & award lookup traffic to the Press & Recognition section |
| `/disclaimer/`, `/legal-disclaimer` | `/disclaimer` | Normalizes trailing slash and alternate legal disclaimer slug |
| `/fintech-and-regulatory-compliance` | `/expertise/fintech-regulatory-compliance` | Clean service URL migration |
| `/intellectual-property-al-legal-advisor` | `/expertise/intellectual-property-ai` | Fixes legacy "al" slug typo while preserving any backlinks/bookmarks |
| `/intellectual-property-ai-legal-advisor` | `/expertise/intellectual-property-ai` | Handles corrected spelling variant |
| `/insurance-product-liability-solutions` | `/expertise/insurance-product-liability` | Clean service URL migration |
| `/real-estate-construction-disputes` | `/expertise/real-estate-construction` | Clean service URL migration |
| `/aviation-law-consultancy` | `/expertise/aviation-law` | Clean service URL migration |
| `/dispute-resolution-services` | `/expertise/dispute-resolution` | Clean service URL migration |
| `/corporate-legal-advisory-services` | `/expertise/corporate-legal-advisory` | Clean service URL migration |
| `/mergers-and-acquisitions` | `/expertise/mergers-acquisitions` | Clean service URL migration |
| `/white-collar-crime` | `/expertise/white-collar-crime` | Promotes legacy fragment service into standalone indexed page |
| `/blue-collar-crime` | `/expertise/blue-collar-crime` | Promotes legacy fragment service into standalone indexed page |
| `/signature-legal-offerings` | `/expertise/signature-legal-offerings` | Promotes legacy `#signatureLegalOffering` section into standalone indexed page |

## 2. Pre-SEO Redesign Dev Slugs Redirected (HTTP 301)

Earlier development builds of the Vite app exposed shorter temporary slugs. Permanent redirects in `vercel.json` preserve link continuity if any bookmark or preview crawl cached them:

| Prior Dev Path | Final Canonical Slug |
| --- | --- |
| `/expertise/corporate-advisory` | `/expertise/corporate-legal-advisory` |
| `/expertise/ma-commercial` | `/expertise/mergers-acquisitions` |
| `/expertise/commercial-litigation` | `/expertise/dispute-resolution` |
| `/expertise/real-estate` | `/expertise/real-estate-construction` |
| `/expertise/aviation` | `/expertise/aviation-law` |
| `/expertise/insurance` | `/expertise/insurance-product-liability` |
| `/expertise/fintech` | `/expertise/fintech-regulatory-compliance` |
| `/expertise/ip-ai` | `/expertise/intellectual-property-ai` |

## 3. Fragment & Internal Routing Behaviour

- **Hash Anchors (`#white-Collar-Crime`, `#Blue-Collar-Crime`, `#signatureLegalOffering`)**: HTTP servers do not receive URL fragments (`#...`). All three areas are now full canonical SSR pages (`/expertise/white-collar-crime`, `/expertise/blue-collar-crime`, `/expertise/signature-legal-offerings`) linked directly from the homepage Legal Expertise section, the `/expertise` directory, and `sitemap.xml`.
- **Subpage Header Navigation**: Primary header links target `/#expertise`, `/#impact`, and `/#recognition`, handled client-side via `src/utils/router.js` with sticky offset compensation and section highlight animations.
- **Internal Proposal Route (`/design-proposal`)**: Served via targeted rewrite in `vercel.json`, excluded from `sitemap.xml`, disallowed in `robots.txt`, and assigned `<meta name="robots" content="noindex, nofollow">`.

## 4. Non-Indexable Host & 404 Safeguards

- **Preview Deployment Guard**: Any request received on `*.vercel.app` (including `https://vlegal-amber.vercel.app`) receives HTTP header `X-Robots-Tag: noindex, nofollow` in `vercel.json`, reinforced at runtime by `src/utils/seoHead.js` so preview environments cannot compete with `https://www.vlegal.ae`.
- **True 404 Handling**: Unlike single-page apps that rewrite `/(.*)` to `/index.html` (returning soft-404 HTTP 200 status codes), `vercel.json` omits the catch-all rewrite. Unknown paths serve `dist/404.html` with genuine HTTP `404` status, `noindex, nofollow`, zero canonical tag, and helpful internal recovery links.
