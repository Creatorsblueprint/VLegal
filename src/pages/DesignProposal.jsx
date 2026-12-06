import React from 'react';
import '../styles/proposal.css';
import { vlegalPalette } from '../data/designTokens';
import SignatureV from '../components/graphics/SignatureV';
import ArchitecturalFrame from '../components/graphics/ArchitecturalFrame';
import GeometricPattern from '../components/graphics/GeometricPattern';
import EditorialDivider from '../components/graphics/EditorialDivider';

function SlideHeader({ pageNumber, sectionTitle }) {
  return (
    <header className="slide-header">
      <div className="slide-brand">
        <img
          src="/branding/daydream/double-d.svg"
          alt="Daydream"
          className="slide-brand-mark"
        />
        <span className="slide-brand-word">
          daydream<span className="slide-brand-dot">.</span>
        </span>
      </div>
      <div className="slide-collab-tag">
        <span className="slide-blue-dot" aria-hidden="true" />
        <span>
          {pageNumber} / {sectionTitle}
        </span>
      </div>
    </header>
  );
}

function SlideFooter({ pageIndex }) {
  return (
    <footer className="slide-footer">
      <span>Daydream by CreatorsBlueprint × Vishal · VLegal Website Redesign Proposal</span>
      <span className="slide-page-num">{pageIndex} / 05</span>
    </footer>
  );
}

export default function DesignProposal() {
  return (
    <div className="proposal-shell">
      {/* Screen-only toolbar hidden automatically in export and print */}
      <div className="proposal-toolbar no-print">
        <div className="proposal-toolbar-meta">
          <span className="proposal-toolbar-dot" aria-hidden="true" />
          <strong>Daydream by CreatorsBlueprint × Vishal</strong>
          <span>· 5-Page 16:9 Editorial Proposal Preview</span>
        </div>
        <div className="proposal-toolbar-actions">
          <a href="/" className="proposal-toolbar-link">
            View Live Hero
          </a>
          <button
            type="button"
            className="proposal-toolbar-btn"
            onClick={() => window.print()}
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* ================================================================
          PAGE 1 : COVER
          ================================================================ */}
      <section className="proposal-slide" data-page="1" aria-label="Page 1: Cover">
        <div className="cover-grid">
          <div className="cover-left">
            <div className="cover-topbar">
              <img
                src="/branding/daydream/daydream-endorsed.svg"
                alt="Daydream by CreatorsBlueprint"
                className="cover-endorsed-logo"
              />
              <span className="cover-client-pill">× VISHAL</span>
            </div>

            <div className="cover-center">
              <div className="cover-kicker">
                <span className="slide-blue-dot" aria-hidden="true" />
                <span>CINEMATIC ROYAL GREEN CONCEPT · DECEMBER 2026</span>
              </div>

              <p className="cover-collab-title">Daydream by CreatorsBlueprint × Vishal</p>

              <h1 className="cover-main-title">VLegal</h1>
              <p className="cover-main-sub">Website Redesign Proposal</p>

              <p className="cover-lead">
                An atmospheric, founder-led private advisory digital flagship in Midnight Forest and
                Royal Green, uniting Vishal Tinani&apos;s personal authority with verified legal
                outcomes and effortless consultation conversion.
              </p>
            </div>

            <div className="cover-bottom-bar">
              <span>Prepared exclusively for Vishal Tinani.</span>
              <span className="slide-page-num">01 / 05</span>
            </div>
          </div>

          <div className="cover-right">
            <div className="cover-forest-plate">
              <div className="cover-plate-atmosphere" aria-hidden="true" />
              <div className="cover-plate-pattern">
                <GeometricPattern
                  color="#B6BBB4"
                  accentColor="#A6B9A2"
                  lineOpacity={0.035}
                  crossOpacity={0.14}
                  opacity={0.78}
                />
              </div>
              <ArchitecturalFrame
                color="#A6B9A2"
                cornerSize={24}
                opacity={0.44}
                strokeWidth={1}
              />
              <SignatureV
                color="#A6B9A2"
                secondaryColor="#F2F0E8"
                strokeWidth={1.35}
                animate={false}
                className="cover-plate-sigv"
              />
              <div className="cover-plate-caption">
                <span>VLegal Signature Identity</span>
                <span>Dubai · UAE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          PAGE 2 : THE TRANSFORMATION
          ================================================================ */}
      <section
        className="proposal-slide"
        data-page="2"
        aria-label="Page 2: The Transformation"
      >
        <SlideHeader pageNumber="02" sectionTitle="THE TRANSFORMATION" />

        <div className="slide-body">
          <div className="slide-title-row">
            <div>
              <div className="slide-eyebrow">
                <span className="slide-blue-dot" aria-hidden="true" />
                <span>FIRST IMPRESSION COMPARISON</span>
              </div>
              <h2 className="slide-title">A New First Impression.</h2>
            </div>
            <p className="slide-subtitle">
              Side-by-side comparison captured at identical 1440 × 900 desktop dimensions.
            </p>
          </div>

          <div className="compare-grid">
            <div className="browser-card">
              <div className="browser-chrome">
                <span className="browser-tag">BEFORE · Current Website</span>
                <span className="browser-url">vlegal-amber.vercel.app · 1440 × 900</span>
              </div>
              <div className="browser-viewport">
                <img
                  src="/images/proposal/before-desktop.png"
                  alt="Existing vlegal-amber.vercel.app desktop homepage hero"
                  className="browser-shot"
                />
              </div>
            </div>

            <div className="browser-card browser-card-after">
              <div className="browser-chrome">
                <span className="browser-tag browser-tag-after">AFTER · Proposed Redesign</span>
                <span className="browser-url">Daydream Royal Green Concept · 1440 × 900</span>
              </div>
              <div className="browser-viewport">
                <img
                  src="/images/proposal/after-desktop.png"
                  alt="Proposed VLegal redesigned desktop homepage hero"
                  className="browser-shot"
                />
              </div>
            </div>
          </div>

          <div className="pillars-row">
            <div className="pillar-item">
              <span className="pillar-num">01</span>
              <h3 className="pillar-title">Unboxed, commanding founder presence.</h3>
              <p className="pillar-desc">
                Replaces stock imagery and floating UI cards with an oversized, background-removed
                portrait of Vishal Tinani emerging naturally from Royal Green studio lighting.
              </p>
            </div>
            <div className="pillar-item">
              <span className="pillar-num">02</span>
              <h3 className="pillar-title">Private advisory editorial hierarchy.</h3>
              <p className="pillar-desc">
                Balances Warm Ivory Cormorant Garamond messaging and a crisp Warm Ivory consultation
                CTA on the left against unboxed AED 55M+, AED 10.8M, and 2× outcomes on the right.
              </p>
            </div>
            <div className="pillar-item">
              <span className="pillar-num">03</span>
              <h3 className="pillar-title">Midnight Forest &amp; Royal Green restraint.</h3>
              <p className="pillar-desc">
                Moves beyond conventional black-and-gold templates into near-black forest depth
                paired with Muted Sage emphasis and a seamless As Featured In media strip.
              </p>
            </div>
          </div>
        </div>

        <SlideFooter pageIndex="02" />
      </section>

      {/* ================================================================
          PAGE 3 : THE NEW VLEGAL
          ================================================================ */}
      <section className="proposal-slide" data-page="3" aria-label="Page 3: The New VLegal">
        <SlideHeader pageNumber="03" sectionTitle="THE NEW VLEGAL" />

        <div className="slide-body">
          <div className="slide-title-row">
            <div>
              <div className="slide-eyebrow">
                <span className="slide-blue-dot" aria-hidden="true" />
                <span>DESKTOP HERO FLAGSHIP</span>
              </div>
              <h2 className="slide-title">Authority, Reimagined.</h2>
            </div>
            <p className="slide-subtitle">
              A contemporary private advisory presence engineered around cinematic restraint,
              personal credibility, and consultation clarity.
            </p>
          </div>

          <div className="showcase-grid">
            <div className="showcase-stage">
              <div className="showcase-frame">
                <div className="showcase-viewport">
                  <img
                    src="/images/proposal/after-desktop.png"
                    alt="Full proposed VLegal desktop hero rendered at 1440 by 900"
                    className="showcase-img"
                  />
                </div>
              </div>
            </div>

            <div className="annotations-rail">
              <div className="annotation-item">
                <p className="annotation-kicker">01 · Portrait</p>
                <h3 className="annotation-title">Oversized unboxed founder integration</h3>
                <p className="annotation-text">
                  Background-removed executive portrait preserves natural skin tones and dissolves
                  cleanly at the lower jacket without frames, cards, or decorative borders.
                </p>
              </div>

              <div className="annotation-item">
                <p className="annotation-kicker">02 · Lighting</p>
                <h3 className="annotation-title">Layered Midnight Forest atmosphere</h3>
                <p className="annotation-text">
                  Directional Royal Green and Emerald Shadow studio illumination rises from behind
                  Vishal while peripheral edges darken and transition naturally on scroll.
                </p>
              </div>

              <div className="annotation-item">
                <p className="annotation-kicker">03 · Credibility</p>
                <h3 className="annotation-title">Unboxed outcomes &amp; press continuity</h3>
                <p className="annotation-text">
                  Cormorant Garamond outcome numerals (AED 55M+, AED 10.8M, 2×) and monochromatic
                  Khaleej Times, India Today, DNA India, and Business Standard mastheads align in
                  one cohesive stage.
                </p>
              </div>

              <div className="annotation-item">
                <p className="annotation-kicker">04 · Conversion</p>
                <h3 className="annotation-title">Editorial typography &amp; decisive CTA</h3>
                <p className="annotation-text">
                  Muted Sage italic emphasis with a hairline rule pairs with a rectangular Warm Ivory
                  consultation button and understated Explore Our Expertise link.
                </p>
              </div>
            </div>
          </div>
        </div>

        <SlideFooter pageIndex="03" />
      </section>

      {/* ================================================================
          PAGE 4 : THE VISUAL IDENTITY
          ================================================================ */}
      <section
        className="proposal-slide"
        data-page="4"
        aria-label="Page 4: The Visual Identity"
      >
        <SlideHeader pageNumber="04" sectionTitle="THE VISUAL IDENTITY" />

        <div className="slide-body">
          <div className="slide-title-row">
            <div>
              <div className="slide-eyebrow">
                <span className="slide-blue-dot" aria-hidden="true" />
                <span>DESIGN SYSTEM &amp; GEOMETRY</span>
              </div>
              <h2 className="slide-title">Designed with Purpose.</h2>
            </div>
            <p className="slide-subtitle">
              Inspired by British racing green, private banking institutions, and architectural
              editorial photography.
            </p>
          </div>

          <div className="swatches-grid-6">
            {vlegalPalette.map((swatch) => (
              <div key={swatch.hex} className="swatch-card">
                <div
                  className="swatch-block"
                  style={{
                    backgroundColor: swatch.hex,
                    border: swatch.needsBorder ? '1px solid #D9CEBC' : 'none',
                  }}
                />
                <div>
                  <h3 className="swatch-name">{swatch.name}</h3>
                  <p className="swatch-hex">{swatch.hex}</p>
                </div>
                <p className="swatch-role">{swatch.role}</p>
              </div>
            ))}
          </div>

          <div className="identity-bottom-grid">
            <div className="typo-plate">
              <div className="typo-block">
                <div className="typo-meta">
                  <span>DISPLAY · CORMORANT GARAMOND</span>
                  <span>400 / 400 ITALIC / 500 / 600</span>
                </div>
                <p className="typo-display-sample">
                  When it matters most,{' '}
                  <span className="typo-display-italic">strategy matters.</span>
                </p>
                <p className="typo-numeral-sample">AED 55M+ · AED 10.8M · 2×</p>
              </div>

              <div
                style={{
                  height: '1px',
                  backgroundColor: 'var(--dd-border)',
                  marginBlock: '12px',
                }}
              />

              <div className="typo-block">
                <div className="typo-meta">
                  <span>INTERFACE &amp; COPY · MANROPE</span>
                  <span>400 / 500 / 600</span>
                </div>
                <p className="typo-sans-labels">
                  VISHAL TINANI · SELECTED OUTCOMES · AS FEATURED IN
                </p>
                <p className="typo-sans-sample">
                  Award-winning UAE legal counsel for businesses, investors and individuals.
                </p>
              </div>
            </div>

            <div className="vector-plate">
              <div className="vector-plate-atmosphere" aria-hidden="true" />
              <GeometricPattern
                color="#B6BBB4"
                accentColor="#A6B9A2"
                lineOpacity={0.035}
                crossOpacity={0.14}
                opacity={0.78}
              />
              <ArchitecturalFrame
                color="#A6B9A2"
                cornerSize={18}
                opacity={0.44}
                strokeWidth={1}
              />
              <div className="vector-stage">
                <span className="vector-callout-left">MUTED SAGE AXES</span>
                <SignatureV
                  color="#A6B9A2"
                  secondaryColor="#F2F0E8"
                  strokeWidth={1.5}
                  animate={false}
                  className="vector-sigv"
                />
                <span className="vector-callout-right">ARCHITECTURAL V</span>
              </div>
              <div>
                <EditorialDivider
                  color="#A6B9A2"
                  lineColor="rgba(182, 187, 180, 0.16)"
                  opacity={0.72}
                />
                <p className="vector-caption">
                  Reserved brand geometry ready for subsequent sections while keeping Vishal&apos;s
                  portrait unobstructed in the hero.
                </p>
              </div>
            </div>
          </div>
        </div>

        <SlideFooter pageIndex="04" />
      </section>

      {/* ================================================================
          PAGE 5 : DESIGNED FOR EVERY SCREEN
          ================================================================ */}
      <section
        className="proposal-slide"
        data-page="5"
        aria-label="Page 5: Designed for Every Screen"
      >
        <SlideHeader pageNumber="05" sectionTitle="RESPONSIVE CRAFT" />

        <div className="slide-body">
          <div className="slide-title-row">
            <div>
              <div className="slide-eyebrow">
                <span className="slide-blue-dot" aria-hidden="true" />
                <span>DESKTOP &amp; MOBILE ADAPTATION</span>
              </div>
              <h2 className="slide-title">Exceptional on Every Device.</h2>
            </div>
            <p className="slide-subtitle">
              Engineered across eight breakpoints from 1920px down to 375px with zero overlapping
              typography or container clutter.
            </p>
          </div>

          <div className="devices-grid">
            <div className="devices-stage">
              <div className="devices-left-col">
                <div className="device-desktop-wrap">
                  <span className="device-micro-label">DESKTOP · 1440 × 900</span>
                  <div className="device-desktop-screen">
                    <img
                      src="/images/proposal/after-desktop.png"
                      alt="Proposed VLegal desktop implementation"
                    />
                  </div>
                </div>

                <div className="device-before-card">
                  <div className="device-before-screen">
                    <img
                      src="/images/proposal/before-mobile.png"
                      alt="Current VLegal mobile view"
                    />
                  </div>
                  <div className="device-before-copy">
                    <span className="device-micro-label">BEFORE · MOBILE 390 × 844</span>
                    <h3 className="device-before-title">Mobile Evolution</h3>
                    <p className="device-before-desc">
                      Replaces generic blue stock cards with an atmospheric founder-led portrait
                      opening, crisp serif headline, Warm Ivory CTA, and unboxed case figures.
                    </p>
                  </div>
                </div>
              </div>

              <div className="device-phone-wrap">
                <div className="device-phone-screen">
                  <img
                    src="/images/proposal/after-mobile.png"
                    alt="Proposed VLegal mobile view at 390 by 844"
                  />
                </div>
                <span className="device-phone-label">AFTER · MOBILE 390 × 844</span>
              </div>
            </div>

            <div className="devices-right-col">
              <div className="mobile-pillars">
                <div className="mobile-pillar-row">
                  <h3 className="mobile-pillar-title">Commanding mobile portrait opening.</h3>
                  <p className="mobile-pillar-desc">
                    Vishal&apos;s portrait leads the screen under Royal Green lighting with soft
                    lower-suit dissolve and zero overlapping text across his face.
                  </p>
                </div>
                <div className="mobile-pillar-row">
                  <h3 className="mobile-pillar-title">Accessible consultation conversion.</h3>
                  <p className="mobile-pillar-desc">
                    Full-width 48px Warm Ivory Book a Consultation button and underlined Explore Our
                    Expertise link sit immediately below the headline.
                  </p>
                </div>
                <div className="mobile-pillar-row">
                  <h3 className="mobile-pillar-title">Unboxed horizontal outcomes ledger.</h3>
                  <p className="mobile-pillar-desc">
                    AED 55M+, AED 10.8M, and 2× align cleanly across a three-column hairline rule
                    with zero card borders.
                  </p>
                </div>
                <div className="mobile-pillar-row">
                  <h3 className="mobile-pillar-title">Continuous press credibility.</h3>
                  <p className="mobile-pillar-desc">
                    Verified publication wordmarks transition smoothly out of the Midnight Forest
                    stage down to 375px with zero horizontal overflow.
                  </p>
                </div>
              </div>

              <div className="closing-colophon">
                <div className="colophon-top">
                  <img
                    src="/branding/daydream/daydream-endorsed.svg"
                    alt="Daydream by CreatorsBlueprint"
                    className="colophon-logo"
                  />
                  <span className="cover-client-pill">× VISHAL</span>
                </div>
                <p className="colophon-collab">Daydream by CreatorsBlueprint × Vishal</p>
                <p className="colophon-line">
                  The beginning of a new digital experience for VLegal.
                </p>
                <div className="colophon-meta">
                  <span>You dream it. We build it.</span>
                  <span className="colophon-domain">
                    <span className="slide-blue-dot" aria-hidden="true" />
                    <span>daydream.ae</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SlideFooter pageIndex="05" />
      </section>
    </div>
  );
}
