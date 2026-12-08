import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Consultation from '../components/home/Consultation';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import {
  featuredImpactStories,
  getCaseStudyBySlug,
  impactSection,
} from '../data/caseStudies';
import { getPracticeBySlug } from '../data/services';
import { getCaseStudyEnquiryMailto } from '../utils/contactEmail';
import { trackEmailCtaClick } from '../utils/analytics';
import { EASE_EDITORIAL, useMotionCapability } from '../utils/motion';
import { navigate } from '../utils/router';
import styles from './ImpactPage.module.css';

export default function ImpactPage({ activeSlug = null }) {
  const { shouldAnimate } = useMotionCapability();
  const activeStory = activeSlug ? getCaseStudyBySlug(activeSlug) : null;

  const revealProps = (delay = 0) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE_EDITORIAL },
        }
      : {};

  // Individual Case Study Detail Page (/impact/:slug)
  if (activeStory) {
    const idx = featuredImpactStories.findIndex((s) => s.slug === activeStory.slug);
    const prevStory =
      featuredImpactStories[
        (idx - 1 + featuredImpactStories.length) % featuredImpactStories.length
      ];
    const nextStory = featuredImpactStories[(idx + 1) % featuredImpactStories.length];
    const relatedPractices = (activeStory.relatedPracticeSlugs || [])
      .map((slug) => getPracticeBySlug(slug))
      .filter(Boolean);

    return (
      <div className="vlegal-page">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />

        <main id="main-content" className={`vlegal-main ${styles.pageMain}`}>
          <section className={styles.heroBand} aria-labelledby="vlegal-case-heading">
            <div className={`vlegal-container ${styles.heroInner}`}>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <a href="/" onClick={(e) => navigate('/', e)} className={styles.crumbLink}>
                  Home
                </a>
                <span className={styles.crumbSep} aria-hidden="true">
                  /
                </span>
                <a
                  href="/impact"
                  onClick={(e) => navigate('/impact', e)}
                  className={styles.crumbLink}
                >
                  Our Impact
                </a>
                <span className={styles.crumbSep} aria-hidden="true">
                  /
                </span>
                <span className={styles.crumbCurrent}>{activeStory.category}</span>
              </nav>

              <motion.div className={styles.heroHeader} {...revealProps(0)}>
                <span className={styles.eyebrow}>
                  {activeStory.number} · {activeStory.category}
                </span>
                <h1 id="vlegal-case-heading" className={styles.heroTitle}>
                  {activeStory.headline}
                </h1>
                <p className={styles.heroOverview}>{activeStory.summary}</p>

                <div className={styles.heroActions}>
                  <Button
                    variant="primary"
                    href={getCaseStudyEnquiryMailto()}
                    external={false}
                    onClick={() =>
                      trackEmailCtaClick({ placement: `case-detail-${activeStory.slug}` })
                    }
                    icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
                  >
                    Discuss Your Case
                  </Button>
                  <Button
                    variant="editorialLink"
                    href="/impact"
                    onClick={(e) => navigate('/impact', e)}
                  >
                    All Impact Stories
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          <section className={styles.detailBand} aria-label="Case Summary">
            <div className={`vlegal-container ${styles.detailGrid}`}>
              <div className={styles.detailColumn}>
                <div className={styles.detailBlock}>
                  <span className={styles.eyebrow}>MATTER OVERVIEW</span>
                  <h2 className={styles.blockHeading}>Scope &amp; Context</h2>
                  <p className={styles.blockText}>{activeStory.detail.overview}</p>
                </div>

                <div className={styles.detailBlock}>
                  <span className={styles.eyebrow}>THE LEGAL CHALLENGE</span>
                  <h2 className={styles.blockHeading}>Issues Presented</h2>
                  <p className={styles.blockText}>{activeStory.detail.challenge}</p>
                </div>

                <div className={styles.detailBlock}>
                  <span className={styles.eyebrow}>DOCUMENTED CONTRIBUTION</span>
                  <h2 className={styles.blockHeading}>Approach Taken</h2>
                  <p className={styles.blockText}>{activeStory.detail.contribution}</p>
                </div>

                <div className={styles.detailBlock}>
                  <span className={styles.eyebrow}>VERIFIED OUTCOME</span>
                  <h2 className={styles.blockHeading}>Result &amp; Recognition</h2>
                  <p className={styles.blockText}>{activeStory.detail.outcome}</p>
                  {activeStory.detail.attribution && (
                    <p className={styles.attribution}>{activeStory.detail.attribution}</p>
                  )}
                </div>

                {activeStory.detail.sources?.length > 0 && (
                  <div className={styles.sourcesBlock}>
                    <span className={styles.eyebrow}>PUBLISHED REFERENCES</span>
                    <div className={styles.sourceLinks}>
                      {activeStory.detail.sources.map((src) => (
                        <a
                          key={src.label}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.sourceAnchor}
                        >
                          <span>{src.label}</span>
                          <ArrowRight size={13} strokeWidth={1.65} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <p className={styles.disclaimer}>{impactSection.disclaimer}</p>
              </div>

              <aside className={styles.sideColumn}>
                <figure className={styles.studyMedia}>
                  <img
                    src={activeStory.imageSrc}
                    alt={activeStory.imageAlt}
                    className={styles.studyImg}
                    decoding="async"
                  />
                  <figcaption className={styles.studyCaption}>
                    {activeStory.number} · {activeStory.illustrativeNote}
                  </figcaption>
                </figure>

                {relatedPractices.length > 0 && (
                  <div className={styles.relatedBox}>
                    <span className={styles.eyebrow}>RELATED PRACTICE AREAS</span>
                    <ul className={styles.relatedList}>
                      {relatedPractices.map((practice) => (
                        <li key={practice.slug}>
                          <a
                            href={`/expertise/${practice.slug}`}
                            onClick={(e) => navigate(`/expertise/${practice.slug}`, e)}
                            className={styles.relatedAnchor}
                          >
                            <span>{practice.title}</span>
                            <ArrowRight size={13} strokeWidth={1.65} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </section>

          <section className={styles.pagerBand} aria-label="Adjacent case stories">
            <div className={`vlegal-container ${styles.pagerGrid}`}>
              <a
                href={prevStory.href}
                onClick={(e) => navigate(prevStory.href, e)}
                className={styles.pagerLink}
              >
                <span className={styles.pagerLabel}>
                  <ArrowLeft size={13} strokeWidth={1.6} aria-hidden="true" />
                  <span>Previous Story</span>
                </span>
                <span className={styles.pagerTitle}>{prevStory.headline}</span>
              </a>

              <a
                href={nextStory.href}
                onClick={(e) => navigate(nextStory.href, e)}
                className={`${styles.pagerLink} ${styles.pagerLinkRight}`}
              >
                <span className={styles.pagerLabel}>
                  <span>Next Story</span>
                  <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className={styles.pagerTitle}>{nextStory.headline}</span>
              </a>
            </div>
          </section>

          <Consultation />
        </main>

        <Footer />
      </div>
    );
  }

  // Impact Index View (/impact)
  return (
    <div className="vlegal-page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" className={`vlegal-main ${styles.pageMain}`}>
        <section className={styles.heroBand} aria-labelledby="vlegal-impact-page-heading">
          <div className={`vlegal-container ${styles.heroInner}`}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <a href="/" onClick={(e) => navigate('/', e)} className={styles.crumbLink}>
                Home
              </a>
              <span className={styles.crumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.crumbCurrent}>Our Impact</span>
            </nav>

            <motion.div className={styles.heroHeader} {...revealProps(0)}>
              <span className={styles.eyebrow}>{impactSection.eyebrow}</span>
              <h1 id="vlegal-impact-page-heading" className={styles.heroTitle}>
                {impactSection.heading}
              </h1>
              <p className={styles.heroOverview}>
                Published commercial outcomes, criminal defense dismissals, and humanitarian legal assistance across the United Arab Emirates.
              </p>
            </motion.div>
          </div>
        </section>

        <section className={styles.indexBand} aria-label="Published Impact Stories">
          <div className={`vlegal-container ${styles.indexList}`}>
            {featuredImpactStories.map((story) => (
              <article key={story.id} className={styles.indexRow}>
                <figure className={styles.indexThumbWrap}>
                  <img
                    src={story.imageSrc}
                    alt={story.imageAlt}
                    className={styles.indexThumb}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>

                <div className={styles.indexContent}>
                  <span className={styles.eyebrow}>
                    {story.number} · {story.category}
                  </span>
                  <h2 className={styles.indexTitle}>{story.headline}</h2>
                  <p className={styles.indexSummary}>{story.summary}</p>
                  <div className={styles.indexLinks}>
                    <a
                      href={story.href}
                      onClick={(e) => navigate(story.href, e)}
                      className={styles.sourceAnchor}
                    >
                      <span>{story.ctaLabel}</span>
                      <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}

            <p className={styles.disclaimer}>{impactSection.disclaimer}</p>
          </div>
        </section>

        <Consultation />
      </main>

      <Footer />
    </div>
  );
}
