# VLegal: Design Review & Visual QA Log (Royal Green Refinement)

**Project:** Daydream by CreatorsBlueprint × Vishal · VLegal Website Redesign & Proposal  
**Baseline Target:** `https://vlegal-amber.vercel.app`  
**Capabilities Used:** `frontend-design-architect`, `frontend-design`, `ui-ux-pro-max`, Playwright headless browser QA, PyTorch `DeepLabV3-ResNet101` + OpenCV `GrabCut` image isolation. (`rembg` was not installed; `shadcn` MCP was unnecessary because the project uses React + CSS Modules without Tailwind/shadcn primitives.)

---

## Phase 1: Internal 3-Variation Visual Exploration (`1440×900`)

Rendered and inspected three production variations before finalizing:
- **Variation A: Midnight Forest (`#080F0D` ground + restrained `#102820` / `#214638` studio spotlight + Option A Warm Ivory CTA)** -> **SELECTED**. Delivers unmistakable near-black private-banking authority, crispest legibility for `Cormorant Garamond` headlines and outcomes, natural visual integration with the authentic gold VLegal logo, and strongest conversion contrast on the rectangular `#F2F0E8` consultation CTA.
- **Variation B: Royal Emerald (stronger green wash across the full hero)** -> Visually rich, though slightly greener across the peripheral margins than private-banking restraint warrants.
- **Variation C: Heritage Green (muted sage atmosphere + Option B Deep Royal Green CTA)** -> Refined, yet the dark green CTA blends slightly into the dark forest backdrop compared to the decisive Warm Ivory button in Variation A.

---

## Phase 2: Iterative Visual Critique & Fixes Applied

1. **Shoulder Edge Box Artifact (`Iteration 1 -> Iteration 2`)**: A rectangular side-fade overlay (`portraitEdgeFade`) and lower box dissolve (`portraitFloorDissolve`) initially created subtle horizontal steps behind Vishal's lapels against the lit green background. Replaced both overlays with a unified intersected CSS mask (`linear-gradient` vertical suit fade intersected with an elliptical `radial-gradient` shoulder feather) directly on `.portraitImg`, making his shoulders melt seamlessly into the illuminated Midnight Forest atmosphere with zero container lines.
2. **Editorial Two-Line Headline Rhythm (`Iteration 1 -> Iteration 2`)**: Widened the left editorial column (`420px` desktop, `355px` at `1280px`) and tuned `Cormorant Garamond` clamp sizing so `"When it matters most,"` and `"strategy matters."` hold a clean two-line editorial rhythm across `1920px`, `1440px`, `1280px`, and `1024px`, completely clear of Vishal's face and ears.
3. **Neck Matting Protection (`Portrait Pipeline`)**: Extended the foreground protection mask across Vishal's neck, collar, and tie knot + filled connected-component holes so zero background pixels leaked below his chin while removing all walnut/mahogany perimeter remnants.
4. **First-Viewport Fit (`1440×900` & `1920×1080`)**: Tuned `.heroSection` and `.heroStage` height bounds so the navbar, centered oversized portrait, left editorial CTA, right unboxed outcomes, and bottom `As Featured In` press strip fit cleanly inside the opening desktop viewport.

---

## Phase 3: 8-Breakpoint QA Verification & Design Score

Tested rendered production builds via Playwright across `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `430×932`, `390×844`, and `375×812`:
- **Console / Page Errors:** `0` across all 8 viewports
- **Horizontal Overflow (`scrollWidth > innerWidth`):** `0` across all 8 viewports
- **Loaded Font Faces:** `24` (`Cormorant Garamond`, `Manrope`, `Plus Jakarta Sans`)
- **Em/En Dash Audit:** `0` occurrences across `index.html`, `src/`, and `docs/`
- **Design Agent Assessment:** **95 / 100** (Zero unresolved critical visual, contrast, or accessibility issues; production recommendation remains sourcing a `1600px+` camera original of Vishal's headshot prior to final live deployment.)
