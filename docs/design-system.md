# VLegal: Visual Design System Specification (Royal Green Identity)

## 1. Colour System (`src/styles/variables.css` & `src/data/designTokens.js`)

### Core 6 VLegal Royal Green Colours
| Token | Name | HEX | Role |
| :--- | :--- | :--- | :--- |
| `--vlegal-midnight` | **Midnight Forest** | `#080F0D` | Primary near-black ground establishing private-advisory authority |
| `--vlegal-royal` | **Royal Green** | `#102820` | Atmospheric mid-tone depth revealed around focal zones |
| `--vlegal-emerald` | **Emerald Shadow** | `#214638` | Restrained directional studio illumination behind Vishal |
| `--vlegal-sage` | **Muted Sage** | `#A6B9A2` | Italic headline emphasis, editorial underlines, section rules & award line |
| `--vlegal-ivory` | **Warm Ivory** | `#F2F0E8` | Editorial serif headlines, outcome numerals & primary CTA fill |
| `--vlegal-silver` | **Soft Silver** | `#B6BBB4` | Supporting copy, navigation links, outcome labels & press wordmarks |

### Brand Logo & Isolation Rules
- **Authentic Logo**: `public/branding/vlegal/vlegal-logo.png` is preserved in its original gold colourway and stands independently against the Midnight Forest / Royal Green ground without recolouring. Gold is NOT used elsewhere for buttons, text highlights, or decorative icons.
- **Proposal Shell Isolation**: Daydream proposal shell tokens (`--dd-cream: #F7F1E7`, `--dd-paper: #FAF6F0`, `--dd-blob: #EFE5D8`, `--dd-border: #E2D5C4`, `--dd-ink: #111111`, `--dd-blueprint: #064EF5`) are scoped exclusively to `/design-proposal` (`src/styles/proposal.css`).

---

## 2. Typography Pairing & Punctuation Standard

- **Display Editorial Serif (`Cormorant Garamond`, `400`, `400 italic`, `500`, `600`)**:
  - Hero `<h1>`: `When it matters most,` (Warm Ivory `#F2F0E8`) followed by `strategy matters.` (Muted Sage `#A6B9A2` italic with a fine `1px` sage underline).
  - Unboxed outcome numerals (`AED 55M+`, `AED 10.8M`, `2×`): `lining-nums tabular-nums`.
- **Interface & Supporting Sans (`Manrope`, `400`, `500`, `600`)**:
  - Restrained sentence-case and quiet micro-labels (`VISHAL TINANI`, `Selected Outcomes`, `As Featured In`), founder identification, navigation, and rectangular CTAs.
- **Strict Punctuation Rule**: Em dashes (`U+2014`) and en dashes (`U+2013`) are permanently forbidden across all source copy, proposal slides, and documentation.

---

## 3. Cinematic Lighting, Scroll Behaviour & Anti-AI Discipline

- **Multi-Layered Studio Illumination**: Soft elliptical Royal Green & Emerald Shadow studio pools behind Vishal + subtle side pools + peripheral vignette (`#050A08`) + `0.032` SVG fractal-noise film grain texture. Zero neon glows, zero sharp circular blobs.
- **Scroll-Driven Spatial Transitions**: Framer Motion `useScroll` + `useTransform` gently shifts the atmospheric light layer and dims hero lighting into darkness as the visitor scrolls toward the Media Recognition band (disabled when `prefers-reduced-motion: reduce` or `?export=true`).
- **Anti-AI Pattern Removal**: Location pills, floating badges, rounded stat cards, practice-area cards in the hero, arched portrait frames, circular arrow medallions, and decorative icon boxes are completely eliminated. `heroContent.services` remains stored in `src/data/achievements.js` for future lower-page sections.
