import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { featuredImpactStories, impactSection } from '../../data/caseStudies';
import {
  DISTANCES,
  DURATIONS,
  EASE_EDITORIAL,
  EditorialHeading,
  EditorialReveal,
  EditorialRule,
  VIEWPORT_ONCE,
  useAnchorHighlight,
  useMotionCapability,
} from '../../utils/motion';
import { navigate } from '../../utils/router';
import { trackEmailCtaClick } from '../../utils/analytics';
import Button from '../ui/Button';
import styles from './OurImpact.module.css';

export default function OurImpact() {
  const sectionRef = useRef(null);
  const [activeStory, setActiveStory] = useState(null);
  const { shouldAnimate, isMobile } = useMotionCapability();
  const isHighlighted = useAnchorHighlight('impact', 1650);

  const isDesktopScroll = shouldAnimate && !isMobile;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const chapterVeilOpacity = useTransform(scrollYProgress, [0, 0.28, 1], [0.44, 0, 0]);
  const mediaDepthY = useTransform(scrollYProgress, [0, 1], ['-10px', '10px']);

  const leadStory = featuredImpactStories.find((s) => s.featured) || featuredImpactStories[0];
  const supportingStories = featuredImpactStories.filter((s) => s.id !== leadStory.id);

  useEffect(() => {
    if (!activeStory) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveStory(null);
      }
    };
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeStory]);

  const revealProps = (delay = 0) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: DISTANCES.md },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT_ONCE,
          transition: { duration: DURATIONS.editorial, delay, ease: EASE_EDITORIAL },
        }
      : {};

  const maskRevealProps = (delay = 0) =>
    shouldAnimate
      ? {
          initial: { clipPath: 'inset(7% 0% 0% 0%)', opacity: 0.72 },
          whileInView: { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
          viewport: VIEWPORT_ONCE,
          transition: { duration: 0.88, delay, ease: EASE_EDITORIAL },
        }
      : {};

  return (
    <section
      ref={sectionRef}
      id="impact"
      className={`${styles.impactSection} ${isHighlighted ? styles.isHighlighted : ''}`}
      data-highlighted={isHighlighted ? 'true' : 'false'}
      aria-labelledby="vlegal-impact-heading"
    >
      {/* Chapter emergence shadow veil easing off as visitor enters Our Impact */}
      {shouldAnimate && (
        <motion.div
          className={styles.chapterShadowVeil}
          aria-hidden="true"
          style={{ opacity: chapterVeilOpacity }}
        />
      )}

      <div className={`vlegal-container ${styles.impactInner}`}>
        {/* Section Header */}
        <header className={styles.sectionHeader}>
          <EditorialReveal className={styles.headerLeft} delay={0} distance={DISTANCES.xs}>
            <span className={styles.eyebrow}>{impactSection.eyebrow}</span>
            <EditorialHeading id="vlegal-impact-heading" className={styles.heading} delay={0.05}>
              {impactSection.heading}
            </EditorialHeading>
          </EditorialReveal>
          <EditorialReveal delay={0.1} distance={DISTANCES.xs}>
            <p className={styles.supporting}>{impactSection.supporting}</p>
          </EditorialReveal>
        </header>

        {/* Featured Story 01: Humanitarian Legal Assistance */}
        <article className={styles.leadStory}>
          <motion.figure className={styles.leadMediaWrap} {...maskRevealProps(0.06)}>
            <motion.img
              src={leadStory.imageSrc}
              alt={leadStory.imageAlt}
              className={styles.leadMedia}
              style={isDesktopScroll ? { y: mediaDepthY } : undefined}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.mediaScrim} aria-hidden="true" />
            <figcaption className={styles.mediaCaption}>
              {leadStory.number} · {leadStory.illustrativeNote}
            </figcaption>
          </motion.figure>

          <motion.div className={styles.leadContent} {...revealProps(0.1)}>
            <span className={styles.storyCategory}>{leadStory.category}</span>
            <h3 className={styles.leadHeadline}>{leadStory.headline}</h3>
            <p className={styles.leadSummary}>{leadStory.summary}</p>
            <p className={styles.attributionNote}>{leadStory.detail.attribution}</p>

            <div className={styles.storyActionWrap}>
              <button
                type="button"
                className={styles.storyLink}
                onClick={() => setActiveStory(leadStory)}
              >
                <span>{leadStory.ctaLabel}</span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <a
                href={leadStory.href}
                onClick={(e) => navigate(leadStory.href, e)}
                className={styles.storyPageLink}
              >
                <span>Case Page</span>
                <ArrowRight size={13} strokeWidth={1.65} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </article>

        <EditorialRule className={styles.sectionRule} delay={0.05} />

        {/* Asymmetric Supporting Stories 02 & 03 */}
        <div className={styles.supportingGrid}>
          {supportingStories.map((story, idx) => (
            <article key={story.id} className={styles.supportingStory}>
              <motion.figure
                className={styles.supportingMediaWrap}
                {...maskRevealProps(0.08 + idx * 0.08)}
              >
                <motion.img
                  src={story.imageSrc}
                  alt={story.imageAlt}
                  className={styles.supportingMedia}
                  style={isDesktopScroll ? { y: mediaDepthY } : undefined}
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.mediaScrim} aria-hidden="true" />
                <figcaption className={styles.mediaCaption}>
                  {story.number} · {story.illustrativeNote}
                </figcaption>
              </motion.figure>

              <motion.div className={styles.supportingBody} {...revealProps(0.12 + idx * 0.08)}>
                <span className={styles.storyCategory}>{story.category}</span>
                <h3 className={styles.supportingHeadline}>{story.headline}</h3>
                <p className={styles.supportingSummary}>{story.summary}</p>

                <div className={styles.storyActionWrap}>
                  <button
                    type="button"
                    className={styles.storyLink}
                    onClick={() => setActiveStory(story)}
                  >
                    <span>{story.ctaLabel}</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <a
                    href={story.href}
                    onClick={(e) => navigate(story.href, e)}
                    className={styles.storyPageLink}
                  >
                    <span>Case Page</span>
                    <ArrowRight size={13} strokeWidth={1.65} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </article>
          ))}
        </div>

        {/* Bottom CTA & Required Disclaimer */}
        <EditorialReveal className={styles.sectionFooter} delay={0.1} distance={DISTANCES.xs}>
          <div className={styles.footerActions}>
            <Button
              variant="primary"
              href={impactSection.primaryCta.href}
              external={impactSection.primaryCta.external}
              onClick={() => trackEmailCtaClick(impactSection.primaryCta.label, '/#impact')}
              icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
            >
              {impactSection.primaryCta.label}
            </Button>
            <Button
              variant="editorialLink"
              href="/impact"
              onClick={(e) => navigate('/impact', e)}
            >
              View All Impact &amp; Cases
            </Button>
          </div>
          <p className={styles.disclaimer}>{impactSection.disclaimer}</p>
        </EditorialReveal>
      </div>

      {/* Case Brief Modal mounted via Portal above fixed Navbar & all sections */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeStory && (
              <motion.div
                className={styles.modalBackdrop}
                role="presentation"
                initial={shouldAnimate ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                exit={shouldAnimate ? { opacity: 0 } : undefined}
                transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                onClick={(event) => {
                  if (event.target === event.currentTarget) setActiveStory(null);
                }}
              >
                <motion.div
                  className={styles.modalDialog}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="case-brief-title"
                  initial={shouldAnimate ? { opacity: 0, x: 24 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldAnimate ? { opacity: 0, x: 20 } : undefined}
                  transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                >
                  <div className={styles.modalHeader}>
                    <div>
                      <span className={styles.modalCategory}>
                        {activeStory.number} · {activeStory.category}
                      </span>
                      <h3 id="case-brief-title" className={styles.modalTitle}>
                        {activeStory.headline}
                      </h3>
                    </div>
                    <button
                      type="button"
                      className={styles.modalClose}
                      aria-label="Close case summary"
                      onClick={() => setActiveStory(null)}
                    >
                      <X size={20} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </div>

                  <div className={styles.modalBody}>
                    <div className={styles.modalBlock}>
                      <span className={styles.modalLabel}>Matter Overview</span>
                      <p className={styles.modalText}>{activeStory.detail.overview}</p>
                    </div>

                    <div className={styles.modalBlock}>
                      <span className={styles.modalLabel}>The Legal Context</span>
                      <p className={styles.modalText}>{activeStory.detail.challenge}</p>
                    </div>

                    <div className={styles.modalBlock}>
                      <span className={styles.modalLabel}>Contribution</span>
                      <p className={styles.modalText}>{activeStory.detail.contribution}</p>
                    </div>

                    <div className={styles.modalBlock}>
                      <span className={styles.modalLabel}>Documented Outcome</span>
                      <p className={styles.modalText}>{activeStory.detail.outcome}</p>
                    </div>

                    {activeStory.detail.sources?.length > 0 && (
                      <div className={styles.modalSources}>
                        <span className={styles.modalLabel}>Published References</span>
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
                              <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <p className={styles.modalDisclaimer}>{impactSection.disclaimer}</p>
                  </div>

                  <div className={styles.modalFooter}>
                    <Button
                      variant="primary"
                      href={impactSection.secondaryCta.href}
                      external={impactSection.secondaryCta.external}
                      onClick={() => {
                        trackEmailCtaClick(impactSection.secondaryCta.label, activeStory.href);
                        setActiveStory(null);
                      }}
                      icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
                    >
                      {impactSection.secondaryCta.label}
                    </Button>
                    <Button
                      variant="editorialLink"
                      href={activeStory.href}
                      onClick={(e) => {
                        setActiveStory(null);
                        navigate(activeStory.href, e);
                      }}
                    >
                      Open Full Case Page
                    </Button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
