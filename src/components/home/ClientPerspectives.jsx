import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  testimonialsSection,
  displayTestimonials,
} from '../../data/testimonials';
import {
  DISTANCES,
  DURATIONS,
  EASE_EDITORIAL,
  EditorialHeading,
  EditorialReveal,
  useMotionCapability,
} from '../../utils/motion';
import { navigate } from '../../utils/router';
import { isMailtoHref } from '../../utils/contactEmail';
import { trackEmailCtaClick } from '../../utils/analytics';
import styles from './ClientPerspectives.module.css';

export default function ClientPerspectives() {
  const [[activeIndex, direction], setSlide] = useState([0, 1]);
  const touchStartX = useRef(null);
  const { shouldAnimate } = useMotionCapability();

  const items = displayTestimonials;

  // Softly preload sibling portrait cutouts so carousel swaps remain instant
  useEffect(() => {
    if (typeof window === 'undefined') return;
    items.forEach((item) => {
      if (item.photoSrc) {
        const preload = new window.Image();
        preload.src = item.photoSrc;
      }
    });
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  const safeIndex = activeIndex % items.length;
  const activeItem = items[safeIndex];
  const hasMultiple = items.length > 1;
  const formatIndex = (idx) => `0${idx + 1}`.slice(-2);

  const handlePrev = () => {
    setSlide(([prev]) => [prev === 0 ? items.length - 1 : prev - 1, -1]);
  };

  const handleNext = () => {
    setSlide(([prev]) => [prev === items.length - 1 ? 0 : prev + 1, 1]);
  };

  const handleKeyDown = (event) => {
    if (!hasMultiple) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const deltaX = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (deltaX > 42) {
      handlePrev();
    } else if (deltaX < -42) {
      handleNext();
    }
  };

  const hasPortraitCutout = Boolean(activeItem.photoApproved && activeItem.photoSrc);
  const mediaSrc = hasPortraitCutout
    ? activeItem.photoSrc
    : testimonialsSection.atmosphericPhoto.src;
  const mediaAlt = hasPortraitCutout
    ? activeItem.photoAlt || activeItem.author
    : testimonialsSection.atmosphericPhoto.alt;

  const renderAnimatedCounter = () => (
    <span className={styles.pagerCount}>
      <span className={styles.countViewport}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={safeIndex}
            className={styles.countDigit}
            initial={shouldAnimate ? { opacity: 0, y: direction * 7 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldAnimate ? { opacity: 0, y: direction * -7 } : undefined}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
          >
            {formatIndex(safeIndex)}
          </motion.span>
        </AnimatePresence>
      </span>
      <span aria-hidden="true"> / {formatIndex(items.length - 1)}</span>
    </span>
  );

  return (
    <section
      id="perspectives"
      className={styles.perspectivesSection}
      aria-labelledby="vlegal-perspectives-heading"
      onKeyDown={handleKeyDown}
    >
      <div className={`vlegal-container ${styles.perspectivesInner}`}>
        <div className={styles.headerRow}>
          <EditorialReveal delay={0} distance={DISTANCES.xs}>
            <span className={styles.eyebrow}>{testimonialsSection.eyebrow}</span>
            <EditorialHeading
              id="vlegal-perspectives-heading"
              className={styles.heading}
              delay={0.05}
            >
              {testimonialsSection.heading}
            </EditorialHeading>
          </EditorialReveal>

          {hasMultiple && (
            <div className={styles.desktopPager} aria-label="Testimonial controls">
              <button
                type="button"
                className={styles.pagerBtn}
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
              </button>
              {renderAnimatedCounter()}
              <button
                type="button"
                className={styles.pagerBtn}
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <EditorialReveal
          className={styles.stageGrid}
          delay={0.06}
          distance={DISTANCES.sm}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={styles.quoteColumn}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={activeItem.id}
                custom={direction}
                className={styles.quoteBlock}
                aria-live="polite"
                initial={shouldAnimate ? { opacity: 0, x: direction * 18 } : false}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldAnimate ? { opacity: 0, x: direction * -14 } : undefined}
                transition={{ duration: DURATIONS.fast + 0.08, ease: EASE_EDITORIAL }}
              >
                <p className={styles.quoteText}>
                  &ldquo;{activeItem.quote}&rdquo;
                </p>

                <footer className={styles.attributionRow}>
                  <span className={styles.attributionRule} aria-hidden="true" />
                  <div className={styles.attributionText}>
                    <cite className={styles.authorName}>{activeItem.author}</cite>
                    {activeItem.attribution && (
                      <span className={styles.authorMeta}>{activeItem.attribution}</span>
                    )}
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {hasMultiple && (
              <div className={styles.mobileControls}>
                <div className={styles.pagerGroup} aria-label="Testimonial controls">
                  <button
                    type="button"
                    className={styles.pagerBtn}
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                  >
                    <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                  {renderAnimatedCounter()}
                  <button
                    type="button"
                    className={styles.pagerBtn}
                    onClick={handleNext}
                    aria-label="Next testimonial"
                  >
                    <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className={styles.ctaRow}>
              <a
                href={testimonialsSection.cta.href}
                target={testimonialsSection.cta.external ? '_blank' : undefined}
                rel={testimonialsSection.cta.external ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (isMailtoHref(testimonialsSection.cta.href)) {
                    trackEmailCtaClick(testimonialsSection.cta.label, '/#perspectives');
                  } else if (!testimonialsSection.cta.external) {
                    navigate(testimonialsSection.cta.href, e);
                  }
                }}
                className={styles.darkCta}
              >
                <span>{testimonialsSection.cta.label}</span>
                <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside
            className={styles.mediaColumn}
            aria-hidden={hasPortraitCutout ? undefined : 'true'}
          >
            <div className={hasPortraitCutout ? styles.portraitStage : styles.mediaFrame}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={activeItem.id}
                  custom={direction}
                  src={mediaSrc}
                  alt={mediaAlt}
                  className={hasPortraitCutout ? styles.portraitImg : styles.mediaImg}
                  decoding="async"
                  initial={shouldAnimate ? { opacity: 0, x: direction * 16 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldAnimate ? { opacity: 0, x: direction * -12 } : undefined}
                  transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                />
              </AnimatePresence>
            </div>
          </aside>
        </EditorialReveal>
      </div>
    </section>
  );
}
