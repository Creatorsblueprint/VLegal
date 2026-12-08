import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import '../styles/proposal.css';
import styles from './SeoPlan.module.css';

const CONFIGURED_FIELDS = [
  {
    num: '01',
    title: 'Golden V Search & Browser Icon',
    copy: 'Isolated golden V and quill mark sized for Google Search results, desktop tabs, and mobile bookmarks.',
  },
  {
    num: '02',
    title: 'Unique Title & Meta Description',
    copy: 'Every public page carries a clear UAE legal title and complete summary with zero duplicate copy.',
  },
  {
    num: '03',
    title: 'Canonical URL & Preview Protection',
    copy: 'Consolidated under https://vishaltinani.com while default .github.io URLs remain non-indexed.',
  },
  {
    num: '04',
    title: 'Structured Data (JSON-LD)',
    copy: 'Organization, LegalService, Person, Service, FAQPage, Article, and Breadcrumb schema graphs.',
  },
  {
    num: '05',
    title: 'Social Share Card (1200x630)',
    copy: 'Consistent VLegal image, title, and summary preview when links are shared on WhatsApp or LinkedIn.',
  },
  {
    num: '06',
    title: 'Static HTML, Sitemap & Real 404s',
    copy: 'Pre-rendered HTML on all 20 routes, automated sitemap.xml, robots.txt, and true HTTP 404 responses.',
  },
];

const CORE_PAGES = [
  { route: '/', label: 'Homepage & Practice Overview' },
  { route: '/about-vlegal/vishal-tinani', label: 'Vishal Tinani Founder Profile' },
  { route: '/expertise', label: 'Our Expertise & Who We Serve' },
  { route: '/impact', label: 'Our Impact Archive' },
  { route: '/impact/humanitarian-legal-assistance', label: 'Case: Humanitarian Aid' },
  { route: '/impact/restaurant-investment-dispute', label: 'Case: Restaurant Dispute' },
  { route: '/impact/commercial-dispute-diamond-jewellery', label: 'Case: Commercial Litigation' },
  { route: '/disclaimer', label: 'Legal Disclaimer' },
  { route: '/privacy-policy', label: 'Privacy Policy' },
];

const PRACTICE_PAGES = [
  'corporate-legal-advisory',
  'mergers-acquisitions',
  'signature-legal-offerings',
  'dispute-resolution',
  'white-collar-crime',
  'blue-collar-crime',
  'real-estate-construction',
  'aviation-law',
  'insurance-product-liability',
  'fintech-regulatory-compliance',
  'intellectual-property-ai',
];

const LAUNCH_STEPS = [
  'Point www CNAME in Hostinger to creatorsblueprint.github.io and verify HTTPS.',
  'Submit https://vishaltinani.com/sitemap.xml in Google Search Console.',
  'Inspect Home, Founder Profile, and Expertise URLs for indexing.',
];

function PlanHeader({ sectionLabel, pageNumber }) {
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
        <span>VLegal SEO Plan</span>
        <span className="slide-page-index">{pageNumber} / 03</span>
      </div>
    </header>
  );
}

function PlanFooter({ pageNumber }) {
  return (
    <footer className="slide-footer">
      <div className="slide-footer-left">
        <span className="slide-blue-dot" aria-hidden="true" />
        <span>Daydream by CreatorsBlueprint</span>
      </div>
      <div className="slide-footer-right">
        <span>Prepared for Vishal Tinani</span>
        <span className="slide-footer-sep" aria-hidden="true" />
        <span>Page {pageNumber} of 03</span>
      </div>
    </footer>
  );
}

export default function SeoPlan() {
  const isExport =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('export') === 'true';

  useEffect(() => {
    document.title = 'Daydream x VLegal | SEO Plan';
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
                <p className="toolbar-title">Daydream x VLegal SEO Plan</p>
                <p className="toolbar-subtitle">
                  Three-page SEO visibility overview at 1600 x 900px
                </p>
              </div>
            </div>
            <div className="toolbar-actions">
              <a href="/" className="toolbar-btn toolbar-btn--ghost">
                Back to VLegal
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
                <h1 className="cover-title">SEO Plan for VLegal</h1>
                <p className="cover-subtitle">
                  Google Search Appearance, Page Structure &amp; Launch Plan
                </p>
                <p className="cover-meta">
                  <span>Prepared for Vishal Tinani</span>
                  <span className="cover-meta-dot" aria-hidden="true" />
                  <span>December 2026</span>
                </p>
              </div>
            </div>

            <div className="cover-footer">
              <span className="cover-footer-note">daydream.ae</span>
              <span className="cover-page-num">01 / 03</span>
            </div>
          </div>
        </section>

        {/* PAGE 2: SEARCH APPEARANCE & CONFIGURED FIELDS */}
        <section
          className="proposal-slide"
          aria-label="Page 2: Search Appearance and SEO Fields"
        >
          <PlanHeader sectionLabel="02 · Search Appearance" pageNumber="02" />

          <div className={`slide-body ${styles.slideBody}`}>
            <div className={styles.introBlock}>
              <h2 className="slide-h2">What shows up on Google.</h2>
              <p className="slide-lead">
                Every search result pairs the golden V icon with clear UAE legal titles, accurate
                descriptions, and structured links directly to VLegal&apos;s practice areas.
              </p>
            </div>

            <div className={styles.page2Grid}>
              {/* Left Column: Live Google SERP Previews */}
              <div className={styles.serpColumn}>
                <div className="column-eyebrow">Live Search Result Preview</div>

                <div className={styles.serpCard}>
                  <div className={styles.serpSiteRow}>
                    <span className={styles.serpIconWrap}>
                      <img
                        src="/favicon-96x96.png"
                        alt="VLegal golden V icon"
                        className={styles.serpFavicon}
                      />
                    </span>
                    <div className={styles.serpSiteMeta}>
                      <span className={styles.serpSiteName}>VLegal</span>
                      <span className={styles.serpUrl}>https://vishaltinani.com</span>
                    </div>
                  </div>
                  <div className={styles.serpTitle}>
                    VLegal | Legal Consultants in Dubai &amp; UAE
                  </div>
                  <p className={styles.serpDesc}>
                    VLegal, founded by Vishal Tinani, provides strategic legal advisory, corporate
                    legal services and dispute resolution support across the UAE.
                  </p>
                  <div className={styles.serpSitelinks}>
                    <span>Vishal Tinani Profile</span>
                    <span>Our Expertise</span>
                    <span>Our Impact</span>
                    <span>Corporate Advisory</span>
                  </div>
                </div>

                <div className={styles.serpCard}>
                  <div className={styles.serpSiteRow}>
                    <span className={styles.serpIconWrap}>
                      <img
                        src="/favicon-96x96.png"
                        alt="VLegal golden V icon"
                        className={styles.serpFavicon}
                      />
                    </span>
                    <div className={styles.serpSiteMeta}>
                      <span className={styles.serpSiteName}>VLegal</span>
                      <span className={styles.serpUrl}>
                        https://vishaltinani.com &rsaquo; expertise &rsaquo; corporate-legal-advisory
                      </span>
                    </div>
                  </div>
                  <div className={styles.serpTitle}>
                    Corporate Legal Advisory in Dubai &amp; UAE | VLegal
                  </div>
                  <p className={styles.serpDesc}>
                    Strategic corporate legal advisory in Dubai and the UAE covering company
                    formation, shareholder agreements, governance, and commercial structuring.
                  </p>
                  <div className={styles.serpRichTags}>
                    <span>Breadcrumb Trail</span>
                    <span>Service Schema</span>
                    <span>FAQ Rich Data</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Configured Technical & On-Page Fields */}
              <div className={styles.fieldsColumn}>
                <div className="column-eyebrow">Fields Configured Across Every Page</div>
                <ol className={styles.fieldLedger}>
                  {CONFIGURED_FIELDS.map((item) => (
                    <li key={item.num} className={styles.fieldRow}>
                      <span className={styles.fieldNum}>{item.num}</span>
                      <div className={styles.fieldContent}>
                        <span className={styles.fieldTitle}>{item.title}</span>
                        <span className={styles.fieldCopy}>{item.copy}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <PlanFooter pageNumber="02" />
        </section>

        {/* PAGE 3: PAGE ARCHITECTURE & LAUNCH */}
        <section
          className="proposal-slide"
          aria-label="Page 3: Indexed Pages and Launch Checklist"
        >
          <PlanHeader sectionLabel="03 · Indexed Pages & Launch" pageNumber="03" />

          <div className={`slide-body ${styles.slideBody}`}>
            <div className={styles.introBlock}>
              <h2 className="slide-h2">20 indexable pages built for discovery.</h2>
              <p className="slide-lead">
                Standalone SEO URLs cover VLegal&apos;s founder profile, all 11 practice areas, and
                verified case outcomes with static pre-rendering across GitHub Pages.
              </p>
            </div>

            <div className={styles.page3Grid}>
              {/* Column 1: Core Brand & Impact Pages */}
              <div className={styles.archPanel}>
                <div className="column-eyebrow">01 · Core &amp; Impact (9 Pages)</div>
                <ul className={styles.routeList}>
                  {CORE_PAGES.map((item) => (
                    <li key={item.route} className={styles.routeItem}>
                      <span className={styles.routePath}>{item.route}</span>
                      <span className={styles.routeLabel}>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Practice Area Landing Pages */}
              <div className={styles.archPanel}>
                <div className="column-eyebrow">02 · Practice Areas (11 Pages)</div>
                <div className={styles.slugLead}>Prefix: /expertise/...</div>
                <ul className={styles.slugList}>
                  {PRACTICE_PAGES.map((slug, idx) => (
                    <li key={slug} className={styles.slugItem}>
                      <span className={styles.slugIndex}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={styles.slugCode}>{slug}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.panelNote}>
                  Each page includes UAE context, client FAQs, and direct email enquiry actions.
                </p>
              </div>

              {/* Column 3: Migration & Launch Checklist */}
              <div className={styles.launchColumn}>
                <div className={styles.archPanelCompact}>
                  <div className="column-eyebrow">03 · Domain &amp; Safeguards</div>
                  <div className={styles.statRow}>
                    <span className={styles.statNum}>20</span>
                    <span className={styles.statText}>
                      Pre-rendered static pages served cleanly with custom domain CNAME
                      vishaltinani.com.
                    </span>
                  </div>
                  <p className={styles.safeguardNote}>
                    Default github.io mirrors remain noindex. Optional privacy-safe GA4 activates
                    once VITE_GA4_MEASUREMENT_ID is added.
                  </p>
                </div>

                <div className={styles.archPanelCompact}>
                  <div className="column-eyebrow">04 · Launch Steps</div>
                  <ol className={styles.launchList}>
                    {LAUNCH_STEPS.map((step, idx) => (
                      <li key={step} className={styles.launchItem}>
                        <span className={styles.launchStep}>0{idx + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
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

          <PlanFooter pageNumber="03" />
        </section>
      </div>
    </MotionConfig>
  );
}
