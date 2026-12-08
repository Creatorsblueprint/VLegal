import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import '../styles/proposal.css';

const STRATEGIC_PILLARS = [
  {
    number: '01',
    title: 'Founder-led positioning',
    copy: 'Placing Vishal Tinani at the forefront so prospective clients connect with the leader behind the practice immediately.',
  },
  {
    number: '02',
    title: 'Credibility from the first interaction',
    copy: 'Presenting awards, recognition, and editorial authority upfront with clarity and restraint.',
  },
  {
    number: '03',
    title: 'A clearer client journey',
    copy: 'Guiding visitors naturally from first impression to understanding expertise and booking a consultation.',
  },
];

const JOURNEY_STAGES = [
  {
    step: '01',
    title: 'The Founder',
    purpose: 'Introduce Vishal Tinani immediately and establish personal authority.',
    cta: 'Discover VLegal',
  },
  {
    step: '02',
    title: 'VLegal Success Stories',
    purpose: 'Present verified mandates and outcomes that demonstrate capability.',
    cta: 'Explore Outcomes',
  },
  {
    step: '03',
    title: 'Client Testimonials',
    purpose: 'Build confidence through genuine client feedback and lived experiences.',
    cta: 'Read Testimonials',
  },
  {
    step: '04',
    title: 'Our Legal Expertise',
    purpose: 'Structure UAE practice areas so clients recognise the right legal support.',
    cta: 'View Expertise',
  },
  {
    step: '05',
    title: 'Start a Conversation',
    purpose: 'Convert informed visitors directly into qualified consultations.',
    cta: 'Book Consultation',
  },
];

const PROJECT_SCOPE = [
  'Custom homepage experience',
  'Editorial art direction',
  'Dedicated mobile experience',
  'Personal branding integration for Vishal Tinani',
  'Core website structure & key pages',
  'Consultation & contact flow',
  'Performance & SEO foundations',
  'Launch support',
];

function SlideHeader({ sectionLabel, pageNumber }) {
  return (
    <header className="slide-header">
      <div className="slide-brand-mini">
        <img
          src="/branding/daydream/double-d.svg"
          alt="Daydream"
          className="slide-logo-svg"
        />
        <span className="slide-brand-name">Daydream</span>
        <span className="slide-brand-divider" aria-hidden="true" />
        <span className="slide-section-label">{sectionLabel}</span>
      </div>
      <div className="slide-header-meta">
        <span>VLegal Website Redesign Proposal</span>
        <span className="slide-page-index">{pageNumber} / 04</span>
      </div>
    </header>
  );
}

function SlideFooter({ pageNumber }) {
  return (
    <footer className="slide-footer">
      <div className="slide-footer-left">
        <span className="slide-blue-dot" aria-hidden="true" />
        <span>Daydream by CreatorsBlueprint</span>
      </div>
      <div className="slide-footer-right">
        <span>Prepared for Vishal Tinani</span>
        <span className="slide-footer-sep" aria-hidden="true" />
        <span>Page {pageNumber} of 04</span>
      </div>
    </footer>
  );
}

export default function DesignProposal() {
  const isExport =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('export') === 'true';

  useEffect(() => {
    document.title = 'Daydream x VLegal | Website Redesign Proposal';
    if (isExport) {
      document.body.classList.add('is-export');
    }
    return () => {
      document.body.classList.remove('is-export');
    };
  }, [isExport]);

  return (
    <MotionConfig reducedMotion="always">
      <div className="proposal-shell">
        {!isExport && (
          <div className="proposal-toolbar no-print">
            <div className="toolbar-left">
              <img
                src="/branding/daydream/double-d.svg"
                alt="Daydream"
                className="toolbar-logo"
              />
              <div>
                <p className="toolbar-title">Daydream x VLegal Website Redesign Proposal</p>
                <p className="toolbar-subtitle">
                  Four-page executive presentation at 1600 x 900px
                </p>
              </div>
            </div>
            <div className="toolbar-actions">
              <a href="/" className="toolbar-btn toolbar-btn--ghost">
                View Live VLegal Preview
              </a>
              <button
                type="button"
                className="toolbar-btn toolbar-btn--primary"
                onClick={() => window.print()}
              >
                Print / Save PDF
              </button>
            </div>
          </div>
        )}

        {/* PAGE 1: COVER */}
        <section className="proposal-slide slide-cover" aria-label="Page 1: Cover">
          <div className="cover-frame">
            <div className="cover-center">
              <div className="cover-brand-lockup">
                <img
                  src="/branding/daydream/double-d.svg"
                  alt="Daydream"
                  className="cover-logo"
                />
                <div className="cover-brand-wordmark">Daydream</div>
                <div className="cover-brand-endorsed">by CreatorsBlueprint</div>
                <div className="cover-brand-tagline">You dream it. We build it.</div>
              </div>

              <div className="cover-divider" aria-hidden="true" />

              <div className="cover-proposal-block">
                <h1 className="cover-title">Proposal for VLegal</h1>
                <p className="cover-subtitle">High-Priority Website Redesign</p>
                <p className="cover-meta">
                  <span>Prepared for Vishal Tinani</span>
                  <span className="cover-meta-dot" aria-hidden="true" />
                  <span>December 2026</span>
                </p>
              </div>
            </div>

            <div className="cover-footer">
              <span className="cover-footer-note">daydream.ae</span>
              <span className="cover-page-num">01 / 04</span>
            </div>
          </div>
        </section>

        {/* PAGE 2: THE VISION */}
        <section className="proposal-slide slide-vision" aria-label="Page 2: The Vision">
          <SlideHeader sectionLabel="02 · The Vision" pageNumber="02" />

          <div className="slide-body slide-body--vision">
            <div className="vision-intro">
              <h2 className="slide-h2">A new first impression.</h2>
              <p className="slide-lead">
                Positioning Vishal Tinani at the heart of VLegal, establishing immediate authority,
                and elevating how prospective clients experience the firm online.
              </p>
            </div>

            <div className="comparison-grid">
              <figure className="comparison-figure">
                <figcaption className="comparison-caption">
                  <span className="comparison-tag">Before</span>
                  <span className="comparison-label">Current VLegal Website</span>
                </figcaption>
                <div className="comparison-frame comparison-frame--muted">
                  <img
                    src="/images/proposal/before-desktop.png"
                    alt="Current VLegal homepage screenshot"
                  />
                </div>
              </figure>

              <figure className="comparison-figure">
                <figcaption className="comparison-caption">
                  <span className="comparison-tag comparison-tag--accent">After</span>
                  <span className="comparison-label">Reimagined by Daydream</span>
                </figcaption>
                <div className="comparison-frame comparison-frame--featured">
                  <img
                    src="/images/proposal/after-desktop.png"
                    alt="Reimagined VLegal homepage design by Daydream"
                  />
                </div>
              </figure>
            </div>

            <div className="pillars-grid">
              {STRATEGIC_PILLARS.map((pillar) => (
                <div key={pillar.number} className="pillar-item">
                  <span className="pillar-num">{pillar.number}</span>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-copy">{pillar.copy}</p>
                </div>
              ))}
            </div>
          </div>

          <SlideFooter pageNumber="02" />
        </section>

        {/* PAGE 3: THE WEBSITE EXPERIENCE */}
        <section
          className="proposal-slide slide-experience"
          aria-label="Page 3: The Website Experience"
        >
          <SlideHeader sectionLabel="03 · The Website Experience" pageNumber="03" />

          <div className="slide-body slide-body--experience">
            <div className="experience-intro">
              <h2 className="slide-h2">Designed to build trust. Built to convert.</h2>
              <p className="slide-lead">
                A clear, intentional page progression guides visitors from personal credibility to
                verified legal outcomes and direct consultation.
              </p>
            </div>

            <div className="journey-diagram" aria-label="Five-stage website flow diagram">
              <div className="journey-nodes">
                {JOURNEY_STAGES.map((stage, index) => {
                  const isFinal = index === JOURNEY_STAGES.length - 1;
                  return (
                    <div
                      key={stage.step}
                      className={`journey-node ${isFinal ? 'journey-node--final' : ''}`}
                    >
                      <div className="journey-marker-row">
                        <span
                          className={`journey-dot ${isFinal ? 'journey-dot--active' : ''}`}
                          aria-hidden="true"
                        />
                        <span className="journey-step-num">{stage.step}</span>
                        <span
                          className={`journey-marker-line ${
                            isFinal ? 'journey-marker-line--active' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="journey-title">{stage.title}</h3>
                      <p className="journey-purpose">{stage.purpose}</p>
                      <div className="journey-cta">
                        <svg
                          className="journey-cta-icon"
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M1.5 6h8.5M6.75 2.75L10 6l-3.25 3.25"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{stage.cta}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="journey-rail">
                <span className="journey-rail-line" aria-hidden="true" />
                <span className="journey-rail-label">
                  Persistent path across every section: Book a Consultation
                </span>
                <span className="journey-rail-line" aria-hidden="true" />
              </div>
            </div>

            <div className="experience-conclusion">
              <div className="conclusion-left">
                <span className="conclusion-eyebrow">Credibility Architecture</span>
                <h3 className="conclusion-headline">
                  Real results. Real people. Established expertise.
                </h3>
              </div>
              <div className="conclusion-right">
                <p className="conclusion-copy">
                  Every proof point is structured to earn confidence without clutter, highlighting
                  authentic client experiences, verified legal milestones, and VLegal&apos;s
                  established UAE advisory record.
                </p>
                <p className="conclusion-note">
                  Built strictly around verified client testimonials, documented matter outcomes,
                  and Vishal Tinani&apos;s recognised standing in the UAE.
                </p>
              </div>
            </div>
          </div>

          <SlideFooter pageNumber="03" />
        </section>

        {/* PAGE 4: INVESTMENT */}
        <section className="proposal-slide slide-investment" aria-label="Page 4: Investment">
          <SlideHeader sectionLabel="04 · Investment" pageNumber="04" />

          <div className="slide-body slide-body--investment">
            <div className="investment-intro">
              <h2 className="slide-h2">Bringing the vision to life.</h2>
              <p className="slide-lead">
                A complete, focused redesign scope tailored to establish VLegal&apos;s digital
                presence with editorial precision.
              </p>
            </div>

            <div className="investment-grid">
              <div className="scope-column">
                <div className="column-eyebrow">Project Scope</div>
                <ol className="scope-list">
                  {PROJECT_SCOPE.map((item, idx) => (
                    <li key={item} className="scope-item">
                      <span className="scope-num">0{idx + 1}</span>
                      <span className="scope-text">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pricing-column">
                <div className="pricing-block">
                  <span className="column-eyebrow">Project Investment</span>
                  <div className="pricing-figure">AED 5,000</div>
                  <p className="pricing-note">One-time website redesign investment.</p>
                </div>

                <div className="closing-signoff">
                  <div className="closing-brand-row">
                    <img
                      src="/branding/daydream/double-d.svg"
                      alt="Daydream"
                      className="closing-logo"
                    />
                    <div className="closing-brand-meta">
                      <span className="closing-name">Daydream</span>
                      <span className="closing-endorsed">by CreatorsBlueprint</span>
                    </div>
                  </div>
                  <div className="closing-tagline-row">
                    <span>You dream it. We build it.</span>
                    <span className="closing-domain">daydream.ae</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SlideFooter pageNumber="04" />
        </section>
      </div>
    </MotionConfig>
  );
}
