import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Consultation from '../components/home/Consultation';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import {
  expertiseSection,
  practiceCategories,
  practiceDetails,
  whoWeServeIntro,
  clientSegments,
  getPracticeBySlug,
} from '../data/services';
import { featuredImpactStories, impactSection } from '../data/caseStudies';
import { getServiceEnquiryMailto } from '../utils/contactEmail';
import { trackEmailCtaClick, trackExpertiseNavigation } from '../utils/analytics';
import { navigate } from '../utils/router';
import styles from './ExpertisePage.module.css';

export default function ExpertisePage({ activeSlug = null }) {
  const prefersReducedMotion = useReducedMotion();
  const isExport =
    typeof document !== 'undefined' && document.body?.classList.contains('is-export');
  const shouldAnimate = !prefersReducedMotion && !isExport;

  const activePractice = activeSlug ? getPracticeBySlug(activeSlug) : null;

  const revealProps = (delay = 0) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] },
        }
      : {};

  // Practice Detail View (/expertise/:slug)
  if (activePractice) {
    const activeCategory = practiceCategories.find(
      (cat) => cat.id === activePractice.categoryId
    );
    const siblingPractices = practiceDetails.filter(
      (item) => item.categoryId === activePractice.categoryId
    );
    const currentIdx = practiceDetails.findIndex(
      (item) => item.slug === activePractice.slug
    );
    const prevPractice =
      currentIdx > 0
        ? practiceDetails[currentIdx - 1]
        : practiceDetails[practiceDetails.length - 1];
    const nextPractice =
      currentIdx < practiceDetails.length - 1
        ? practiceDetails[currentIdx + 1]
        : practiceDetails[0];

    const relatedStories = featuredImpactStories.filter((story) =>
      activePractice.relatedCaseIds?.includes(story.id)
    );
    const matchingSegments = clientSegments.filter((seg) =>
      activePractice.relatedSegments?.includes(seg.id)
    );
    const relatedPractices = (activePractice.relatedSlugs || [])
      .map((slug) => getPracticeBySlug(slug))
      .filter(Boolean);

    return (
      <div className="vlegal-page">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />

        <main id="main-content" className={`vlegal-main ${styles.pageMain}`}>
          {/* Architectural Detail Hero */}
          <section className={styles.heroBand}>
            <div className={`vlegal-container ${styles.heroInner}`}>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <a
                  href="/"
                  onClick={(e) => navigate('/', e)}
                  className={styles.crumbLink}
                >
                  Home
                </a>
                <span className={styles.crumbSep} aria-hidden="true">
                  /
                </span>
                <a
                  href="/expertise"
                  onClick={(e) => navigate('/expertise', e)}
                  className={styles.crumbLink}
                >
                  Our Expertise
                </a>
                <span className={styles.crumbSep} aria-hidden="true">
                  /
                </span>
                <span className={styles.crumbCurrent}>{activePractice.title}</span>
              </nav>

              <motion.div className={styles.heroHeader} {...revealProps(0)}>
                <span className={styles.eyebrow}>
                  {activePractice.categoryNumber} · {activePractice.categoryTitle}
                </span>
                <h1 className={styles.heroTitle}>
                  {activePractice.seoH1 || `${activePractice.title}.`}
                </h1>
                <p className={styles.heroTagline}>{activePractice.tagline}</p>
                <p className={styles.heroOverview}>{activePractice.overview}</p>

                <div className={styles.heroActions}>
                  <Button
                    variant="primary"
                    href={getServiceEnquiryMailto(activePractice.title)}
                    external={false}
                    onClick={() =>
                      trackEmailCtaClick(
                        'Book a Consultation',
                        `/expertise/${activePractice.slug}`,
                        activePractice.title
                      )
                    }
                    icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
                  >
                    Book a Consultation
                  </Button>
                  <Button
                    variant="editorialLink"
                    href="/expertise"
                    onClick={(e) => navigate('/expertise', e)}
                  >
                    All Practice Areas
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Scope Ledger & Sticky Context Visual */}
          <section className={styles.scopeBand} aria-label="Practice Scope">
            <div className={`vlegal-container ${styles.scopeGrid}`}>
              <div className={styles.scopeLeft}>
                <div className={styles.blockHeader}>
                  <span className={styles.eyebrow}>How We Advise</span>
                  <h2 className={styles.sectionTitle}>Key legal capabilities.</h2>
                </div>

                <ol className={styles.capabilityList}>
                  {activePractice.capabilities.map((cap, idx) => (
                    <li key={cap.title} className={styles.capabilityRow}>
                      <span className={styles.capabilityNum}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className={styles.capabilityBody}>
                        <h3 className={styles.capabilityTitle}>{cap.title}</h3>
                        <p className={styles.capabilityDesc}>{cap.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {activePractice.uaeContext && (
                  <div className={styles.contextBlock}>
                    <span className={styles.eyebrow}>UAE Jurisdiction Focus</span>
                    <h2 className={styles.sectionTitle}>Regional regulatory and commercial context.</h2>
                    <p className={styles.contextCopy}>{activePractice.uaeContext}</p>
                  </div>
                )}

                {activePractice.faqs?.length > 0 && (
                  <div className={styles.faqBlock}>
                    <span className={styles.eyebrow}>Client Guidance</span>
                    <h2 className={styles.sectionTitle}>Frequently asked questions.</h2>
                    <div className={styles.faqList}>
                      {activePractice.faqs.map((faq) => (
                        <details key={faq.question} className={styles.faqItem}>
                          <summary className={styles.faqSummary}>
                            <span>{faq.question}</span>
                            <span className={styles.faqPlus} aria-hidden="true">+</span>
                          </summary>
                          <p className={styles.faqAnswer}>{faq.answer}</p>
                        </details>
                      ))}
                    </div>
                    <div className={styles.scopeCtaRow}>
                      <Button
                        variant="secondary"
                        href={getServiceEnquiryMailto(activePractice.title)}
                        external={false}
                        onClick={() =>
                          trackEmailCtaClick(
                            'Discuss Your Legal Requirements',
                            `/expertise/${activePractice.slug}`,
                            activePractice.title
                          )
                        }
                        icon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
                      >
                        Discuss Your Legal Requirements
                      </Button>
                    </div>
                  </div>
                )}

                {relatedPractices.length > 0 && (
                  <div className={styles.relatedServicesBlock}>
                    <span className={styles.eyebrow}>Cross-Practice Support</span>
                    <h2 className={styles.sectionTitle}>Related legal expertise.</h2>
                    <div className={styles.relatedServicesGrid}>
                      {relatedPractices.map((rel) => (
                        <a
                          key={rel.slug}
                          href={`/expertise/${rel.slug}`}
                          onClick={(e) => {
                            trackExpertiseNavigation(rel.slug, `/expertise/${activePractice.slug}`);
                            navigate(`/expertise/${rel.slug}`, e);
                          }}
                          className={styles.relatedServiceCard}
                        >
                          <span className={styles.relatedServiceEyebrow}>{rel.categoryTitle}</span>
                          <span className={styles.relatedServiceTitle}>{rel.title}</span>
                          <span className={styles.relatedServiceMeta}>
                            <span>Explore practice</span>
                            <ArrowRight size={13} strokeWidth={1.65} aria-hidden="true" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <aside className={styles.scopeAside}>
                <div className={styles.asideFrame}>
                  <img
                    src={activePractice.imageSrc}
                    alt={activePractice.imageAlt}
                    className={styles.asideImg}
                    decoding="async"
                  />
                  <div className={styles.asideScrim} aria-hidden="true" />
                  <span className={styles.asideCaption}>
                    {activeCategory?.number} · {activeCategory?.title}
                  </span>
                </div>

                <div className={styles.siblingBox}>
                  <span className={styles.eyebrow}>
                    Within {activePractice.categoryTitle}
                  </span>
                  <ul className={styles.siblingList}>
                    {siblingPractices.map((sib) => {
                      const isCurrent = sib.slug === activePractice.slug;
                      return (
                        <li key={sib.slug}>
                          <a
                            href={`/expertise/${sib.slug}`}
                            onClick={(e) => navigate(`/expertise/${sib.slug}`, e)}
                            className={`${styles.siblingLink} ${
                              isCurrent ? styles.siblingLinkCurrent : ''
                            }`}
                            aria-current={isCurrent ? 'page' : undefined}
                          >
                            <span>{sib.title}</span>
                            <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </aside>
            </div>
          </section>

          {/* Warm Ivory Visual Pause: Client Alignment & Related Outcomes */}
          <section className={styles.ivoryBand} aria-label="Client alignment and related outcomes">
            <div className={`vlegal-container ${styles.ivoryInner}`}>
              {relatedStories.length > 0 && (
                <div className={styles.relatedBlock}>
                  <div className={styles.ivoryHeader}>
                    <span className={styles.ivoryEyebrow}>RELATED MATTERS</span>
                    <h2 className={styles.ivoryTitle}>Published work in this area.</h2>
                  </div>

                  <div className={styles.relatedGrid}>
                    {relatedStories.map((story) => (
                      <article key={story.id} className={styles.relatedItem}>
                        <span className={styles.ivoryItemEyebrow}>{story.category}</span>
                        <h3 className={styles.ivoryItemTitle}>{story.headline}</h3>
                        <p className={styles.ivoryItemCopy}>{story.summary}</p>
                        <a
                          href={story.href}
                          onClick={(e) => navigate(story.href, e)}
                          className={styles.ivoryLink}
                        >
                          <span>Read Case Overview</span>
                          <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
                        </a>
                      </article>
                    ))}
                  </div>
                  <p className={styles.ivoryDisclaimer}>{impactSection.disclaimer}</p>
                </div>
              )}

              {matchingSegments.length > 0 && (
                <div className={styles.segmentsWrap}>
                  <div className={styles.ivoryHeader}>
                    <span className={styles.ivoryEyebrow}>WHO WE ADVISE</span>
                    <h2 className={styles.ivoryTitle}>Clients supported in this practice.</h2>
                  </div>

                  <div className={styles.segmentsGrid}>
                    {matchingSegments.map((seg) => (
                      <div key={seg.id} className={styles.segmentItem}>
                        <span className={styles.ivoryItemEyebrow}>{seg.number}</span>
                        <h3 className={styles.ivoryItemTitle}>{seg.title}</h3>
                        <p className={styles.ivoryItemCopy}>{seg.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Sequential Practice Switcher */}
          <section className={styles.pagerBand} aria-label="Adjacent practice areas">
            <div className={`vlegal-container ${styles.pagerGrid}`}>
              <a
                href={`/expertise/${prevPractice.slug}`}
                onClick={(e) => navigate(`/expertise/${prevPractice.slug}`, e)}
                className={styles.pagerLink}
              >
                <span className={styles.pagerLabel}>
                  <ArrowLeft size={13} strokeWidth={1.6} aria-hidden="true" />
                  <span>Previous Practice</span>
                </span>
                <span className={styles.pagerTitle}>{prevPractice.title}</span>
              </a>

              <a
                href={`/expertise/${nextPractice.slug}`}
                onClick={(e) => navigate(`/expertise/${nextPractice.slug}`, e)}
                className={`${styles.pagerLink} ${styles.pagerLinkRight}`}
              >
                <span className={styles.pagerLabel}>
                  <span>Next Practice</span>
                  <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className={styles.pagerTitle}>{nextPractice.title}</span>
              </a>
            </div>
          </section>

          <Consultation practiceArea={activePractice.title} />
        </main>

        <Footer />
      </div>
    );
  }

  // Full Practice Index View (/expertise)
  return (
    <div className="vlegal-page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" className={`vlegal-main ${styles.pageMain}`}>
        <section className={styles.heroBand}>
          <div className={`vlegal-container ${styles.heroInner}`}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <a href="/" onClick={(e) => navigate('/', e)} className={styles.crumbLink}>
                Home
              </a>
              <span className={styles.crumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.crumbCurrent}>Our Expertise</span>
            </nav>

            <motion.div className={styles.heroHeader} {...revealProps(0)}>
              <span className={styles.eyebrow}>{expertiseSection.eyebrow}</span>
              <h1 className={styles.heroTitle}>{expertiseSection.heading}</h1>
              <p className={styles.heroOverview}>{expertiseSection.supporting}</p>
            </motion.div>
          </div>
        </section>

        {/* Complete 5-Category Directory */}
        <section className={styles.directoryBand} aria-label="Practice Areas Directory">
          <div className={`vlegal-container ${styles.directoryList}`}>
            {practiceCategories.map((category) => (
              <article key={category.id} className={styles.directoryRow}>
                <div className={styles.directoryThumbWrap}>
                  <img
                    src={category.imageSrc}
                    alt={category.imageAlt}
                    className={styles.directoryThumb}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className={styles.directoryContent}>
                  <span className={styles.eyebrow}>{category.number}</span>
                  <h2 className={styles.directoryTitle}>{category.title}</h2>
                  <p className={styles.directorySummary}>{category.summary}</p>
                  <div className={styles.directoryLinks}>
                    {category.subServices.map((sub) => (
                      <a
                        key={sub.slug}
                        href={sub.href}
                        onClick={(e) => {
                          trackExpertiseNavigation(sub.slug, '/expertise');
                          navigate(sub.href, e);
                        }}
                        className={styles.directoryAnchor}
                      >
                        <span>{sub.label}</span>
                        <ArrowRight size={14} strokeWidth={1.65} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Warm Ivory Band: Who We Serve (Extracted from vlegal.ae/who-we-serve/) */}
        <section className={styles.ivoryBand} aria-labelledby="vlegal-who-we-serve-heading">
          <div className={`vlegal-container ${styles.ivoryInner}`}>
            <div className={styles.whoWeServeIntro}>
              <div>
                <span className={styles.ivoryEyebrow}>{whoWeServeIntro.eyebrow}</span>
                <h2 id="vlegal-who-we-serve-heading" className={styles.ivoryTitle}>
                  {whoWeServeIntro.heading}
                </h2>
              </div>
              <p className={styles.ivoryLead}>{whoWeServeIntro.philosophy}</p>
            </div>

            <div className={styles.whoGrid}>
              {clientSegments.map((seg) => (
                <div key={seg.id} className={styles.segmentItem}>
                  <span className={styles.ivoryItemEyebrow}>{seg.number}</span>
                  <h3 className={styles.ivoryItemTitle}>{seg.title}</h3>
                  <p className={styles.ivoryItemCopy}>{seg.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Consultation />
      </main>

      <Footer />
    </div>
  );
}
