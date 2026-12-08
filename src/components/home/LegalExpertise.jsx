import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { expertiseSection, practiceCategories } from '../../data/services';
import {
  DISTANCES,
  DURATIONS,
  EASE_EDITORIAL,
  EditorialHeading,
  EditorialReveal,
  VIEWPORT_ONCE,
  useAnchorHighlight,
  useMotionCapability,
} from '../../utils/motion';
import { navigate } from '../../utils/router';
import { getServiceEnquiryMailto } from '../../utils/contactEmail';
import { trackEmailCtaClick, trackExpertiseNavigation } from '../../utils/analytics';
import Button from '../ui/Button';
import styles from './LegalExpertise.module.css';

export default function LegalExpertise() {
  const sectionRef = useRef(null);
  const triggerRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenId, setMobileOpenId] = useState(practiceCategories[0].id);

  const { shouldAnimate, isMobile } = useMotionCapability();
  const isHighlighted = useAnchorHighlight('expertise', 1650);

  const isDesktopScroll = shouldAnimate && !isMobile;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const lightingVeilOpacity = useTransform(scrollYProgress, [0, 0.35, 0.72, 1], [0.24, 0.86, 0.86, 0.32]);

  const activeCategory = practiceCategories[activeIndex] || practiceCategories[0];
  const activeMobileCategory = practiceCategories.find((c) => c.id === mobileOpenId);
  const selectedPracticeTitle = isMobile
    ? activeMobileCategory?.title || activeCategory.title
    : activeCategory.title;
  const serviceMailtoHref = getServiceEnquiryMailto(selectedPracticeTitle);

  const handleTriggerKeyDown = (event, idx) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (idx + 1) % practiceCategories.length;
      setActiveIndex(next);
      triggerRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = (idx - 1 + practiceCategories.length) % practiceCategories.length;
      setActiveIndex(prev);
      triggerRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className={`${styles.expertiseSection} ${isHighlighted ? styles.isHighlighted : ''}`}
      data-highlighted={isHighlighted ? 'true' : 'false'}
      aria-labelledby="vlegal-expertise-heading"
    >
      {/* Controlled directional heritage-olive architectural light veil */}
      <motion.div
        className={styles.lightingVeil}
        aria-hidden="true"
        style={isDesktopScroll ? { opacity: lightingVeilOpacity } : undefined}
      />

      <div className={`vlegal-container ${styles.expertiseInner}`}>
        <header className={styles.sectionHeader}>
          <EditorialReveal className={styles.headerLeft} delay={0} distance={DISTANCES.xs}>
            <span className={styles.eyebrow}>{expertiseSection.eyebrow}</span>
            <EditorialHeading id="vlegal-expertise-heading" className={styles.heading} delay={0.05}>
              {expertiseSection.heading}
            </EditorialHeading>
          </EditorialReveal>
          <EditorialReveal delay={0.1} distance={DISTANCES.xs}>
            <p className={styles.supporting}>{expertiseSection.supporting}</p>
          </EditorialReveal>
        </header>

        {/* Desktop Interactive Architectural Index + Contextual Photography */}
        <div className={styles.desktopLayout}>
          <ul className={styles.practiceList}>
            {practiceCategories.map((category, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.li
                  key={category.id}
                  className={`${styles.practiceRow} ${isActive ? styles.practiceRowActive : ''}`}
                  {...(shouldAnimate
                    ? {
                        initial: { opacity: 0, y: 12 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: VIEWPORT_ONCE,
                        transition: {
                          duration: 0.56,
                          delay: idx * 0.055,
                          ease: EASE_EDITORIAL,
                        },
                      }
                    : {})}
                >
                  {isActive && (
                    <motion.span
                      layoutId="vlegal-expertise-indicator"
                      className={styles.activeIndicator}
                      aria-hidden="true"
                      transition={{ duration: DURATIONS.fast + 0.08, ease: EASE_EDITORIAL }}
                    />
                  )}

                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    type="button"
                    className={styles.practiceTrigger}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleTriggerKeyDown(e, idx)}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span className={styles.practiceNum}>{category.number}</span>
                    <div className={styles.practiceTextWrap}>
                      <div className={styles.practiceTitleRow}>
                        <span className={styles.practiceTitle}>{category.title}</span>
                        <ArrowRight
                          size={16}
                          strokeWidth={1.6}
                          className={styles.practiceArrow}
                          aria-hidden="true"
                        />
                      </div>
                      <p className={styles.practiceSummary}>{category.summary}</p>
                    </div>
                  </button>

                  <div className={styles.subServiceLinks}>
                    {category.subServices.map((sub) => (
                      <a
                        key={sub.slug}
                        href={sub.href}
                        onClick={(e) => navigate(sub.href, e)}
                        className={styles.subServiceAnchor}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* Sticky Contextual Editorial Frame */}
          <aside className={styles.visualStage} aria-label="Selected practice area context">
            <div className={styles.visualFrame}>
              {practiceCategories.map((category, idx) => (
                <img
                  key={category.id}
                  src={category.imageSrc}
                  alt={category.imageAlt}
                  className={`${styles.visualImg} ${
                    idx === activeIndex ? styles.visualImgActive : ''
                  }`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              ))}
              <div className={styles.visualScrim} aria-hidden="true" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  className={styles.visualOverlay}
                  initial={shouldAnimate ? { opacity: 0, y: 6 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldAnimate ? { opacity: 0, y: -4 } : undefined}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                >
                  <span className={styles.visualKicker}>
                    {activeCategory.number} · {activeCategory.title}
                  </span>
                  <ul className={styles.visualHighlights}>
                    {activeCategory.highlights.map((bullet) => (
                      <li key={bullet} className={styles.visualBullet}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </aside>
        </div>

        {/* Independent Accessible Mobile Accordion (Zero Hover Dependency) */}
        <div className={styles.mobileAccordion}>
          {practiceCategories.map((category) => {
            const isOpen = mobileOpenId === category.id;
            const panelId = `expertise-panel-${category.id}`;
            return (
              <div
                key={category.id}
                className={`${styles.mobileItem} ${isOpen ? styles.mobileItemOpen : ''}`}
              >
                <button
                  type="button"
                  className={styles.mobileTrigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setMobileOpenId(isOpen ? '' : category.id)}
                >
                  <div className={styles.mobileTriggerLeft}>
                    <span className={styles.mobileNum}>{category.number}</span>
                    <span className={styles.mobileTitle}>{category.title}</span>
                  </div>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.6}
                    className={`${styles.mobileChevron} ${isOpen ? styles.mobileChevronOpen : ''}`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      className={styles.mobilePanelMotion}
                      initial={shouldAnimate ? { height: 0, opacity: 0 } : false}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={shouldAnimate ? { height: 0, opacity: 0 } : undefined}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    >
                      <div className={styles.mobilePanel}>
                        <div className={styles.mobileMediaWrap}>
                          <img
                            src={category.imageSrc}
                            alt={category.imageAlt}
                            className={styles.mobileMedia}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <p className={styles.mobileSummary}>{category.summary}</p>
                        <div className={styles.mobileSubLinks}>
                          {category.subServices.map((sub) => (
                            <a
                              key={sub.slug}
                              href={sub.href}
                              onClick={(e) => {
                                trackExpertiseNavigation(sub.slug, '/#expertise');
                                navigate(sub.href, e);
                              }}
                              className={styles.subServiceAnchor}
                            >
                              <span>{sub.label}</span>
                              <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Section Bottom CTAs */}
        <EditorialReveal className={styles.sectionFooter} delay={0.1} distance={DISTANCES.xs}>
          <Button
            variant="primary"
            href={expertiseSection.primaryCta.href}
            external={expertiseSection.primaryCta.external}
            onClick={(e) => navigate(expertiseSection.primaryCta.href, e)}
            icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
          >
            {expertiseSection.primaryCta.label}
          </Button>
          <Button
            variant="editorialLink"
            href={serviceMailtoHref}
            external={false}
            onClick={() =>
              trackEmailCtaClick(
                expertiseSection.secondaryCta.label,
                '/#expertise',
                selectedPracticeTitle
              )
            }
          >
            {expertiseSection.secondaryCta.label}
          </Button>
        </EditorialReveal>
      </div>
    </section>
  );
}
