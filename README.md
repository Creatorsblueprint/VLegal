# VLegal — Redesign & Proposal

Daydream by CreatorsBlueprint × Vishal — Homepage Hero Concept & 5-Page Client Proposal.

## Project Structure

```text
VLegal/
├── public/
│   ├── branding/
│   │   ├── daydream/          # Official Daydream SVG marks (proposal-only)
│   │   └── vlegal/            # Original & trimmed VLegal gold logo
│   ├── fonts/                 # Self-hosted WOFF2 fonts (Cormorant Garamond, Manrope, Plus Jakarta Sans)
│   └── images/
│       ├── founder/           # vishal-original.jpg + HD RGBA cutout vishal.webp
│       └── proposal/          # Local copies of before/after desktop & mobile screenshots
├── src/
│   ├── components/
│   │   ├── graphics/          # SignatureV, ArchitecturalFrame, GeometricPattern, EditorialDivider
│   │   ├── home/              # Hero, Achievements, PressRecognition
│   │   ├── layout/            # Navbar, MobileMenu
│   │   └── ui/                # Button
│   ├── data/                  # achievements.js, designTokens.js, navigation.js
│   ├── pages/                 # Home.jsx (/), DesignProposal.jsx (/design-proposal)
│   └── styles/                # fonts.css, variables.css, globals.css, animations.css, proposal.css
├── scripts/
│   ├── capture-existing.js    # Captures authentic before screenshots of https://www.vlegal.ae
│   └── export-preview.js      # Builds dist/, captures after PNGs, exports 5 slide PNGs + PDF
├── exports/
│   ├── before/                # VLegal_Before_Desktop.png, VLegal_Before_Mobile.png
│   ├── after/                 # VLegal_After_Desktop.png, VLegal_After_Mobile.png
│   └── proposal/              # Daydream_x_Vishal_VLegal_Website_Redesign_Proposal.pdf + 5 slide PNGs
└── docs/
    ├── content-sources.md
    ├── design-system.md
    └── design-review.md
```

## Commands

```bash
# Install dependencies
npm install

# Run local development server (/) and proposal preview (/design-proposal)
npm run dev

# Build production bundle
npm run build

# Capture authentic Before screenshots from https://www.vlegal.ae
npm run capture:before

# Build and export After screenshots, 5 high-res proposal PNGs, and 5-page PDF
npm run export:proposal
```

## Scope Note

Per Phase 1–8 project scope, only the homepage hero section (`/`), verified achievements ledger, restrained media recognition band, and the export-only `/design-proposal` route have been implemented. Subsequent website pages (`/about-us`, `/expertise`, `/insights`, `/contact`) are structured to scale from `src/components/`, `src/data/`, and `src/styles/variables.css` upon client approval of this creative direction.
