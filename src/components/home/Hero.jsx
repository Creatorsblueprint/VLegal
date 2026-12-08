import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { heroContent, personalHonoursSection, personalHonours } from '../../data/achievements';
import { discoverVlegalCta, consultationCta } from '../../data/navigation';
import { EASE_EDITORIAL, useMotionCapability } from '../../utils/motion';
import { navigate } from '../../utils/router';
import Button from '../ui/Button';
import Achievements from './Achievements';
import styles from './Hero.module.css';

export default function Hero() {
  const heroRef = useRef(null);
  const { shouldAnimate, isMobile } = useMotionCapability();
  const animate = shouldAnimate;
  const parallaxActive = shouldAnimate && !isMobile;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Layered multi-plane scroll depth across backdrop, monumental typography & portrait (desktop only)
  const archY = useTransform(scrollYProgress, [0, 1], ['0px', '-18px']);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);
  const monumentFirstY = useTransform(scrollYProgress, [0, 1], ['0px', '30px']);
  const monumentLastY = useTransform(scrollYProgress, [0, 1], ['0px', '20px']);
  const monumentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0px', '12px']);

  const fadeUp = (delay = 0) =>
    animate
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.68, delay, ease: EASE_EDITORIAL },
        }
      : {};

  return (
    <section
      ref={heroRef}
      className={styles.heroSection}
      aria-labelledby="vlegal-hero-heading"
    >
      {/* Subtle UAE Monolithic Architectural Backdrop blended into Heritage-Olive Studio */}
      <motion.div
        className={styles.atmosphereLayer}
        aria-hidden="true"
        style={parallaxActive ? { y: archY, opacity: lightOpacity } : undefined}
        {...(animate
          ? {
              initial: { opacity: 0, scale: 1.035 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 1.15, ease: EASE_EDITORIAL },
            }
          : {})}
      >
        <div className={styles.studioBackdrop} />
      </motion.div>

      <div className={styles.peripheralVignette} aria-hidden="true" />

      {/* Oversized VISHAL TINANI Editorial Typography spanning canvas behind portrait */}
      <div className={`vlegal-container ${styles.monumentWrap}`}>
        <motion.h1
          id="vlegal-hero-heading"
          className={styles.monumentH1}
          style={parallaxActive ? { opacity: monumentOpacity } : undefined}
        >
          <motion.span
            className={styles.monumentFirst}
            style={parallaxActive ? { y: monumentFirstY } : undefined}
            {...(animate
              ? {
                  initial: { opacity: 0, x: isMobile ? -12 : -22 },
                  animate: { opacity: 1, x: 0 },
                  transition: { duration: 0.82, delay: 0.08, ease: EASE_EDITORIAL },
                }
              : {})}
          >
            {heroContent.headlineLine1}
          </motion.span>
          <motion.span
            className={styles.monumentLast}
            style={parallaxActive ? { y: monumentLastY } : undefined}
            {...(animate
              ? {
                  initial: { opacity: 0, x: isMobile ? 12 : 22 },
                  animate: { opacity: 1, x: 0 },
                  transition: { duration: 0.82, delay: 0.16, ease: EASE_EDITORIAL },
                }
              : {})}
          >
            {heroContent.headlineLine2}
            <span className={styles.mobilePeriod} aria-hidden="true">
              .
            </span>
          </motion.span>
        </motion.h1>
      </div>

      <div className={styles.filmGrain} aria-hidden="true" />

      {/* Independent Full-Bleed Portrait Layer in Front of Architectural Monument Typography */}
      <motion.div
        className={styles.portraitLayer}
        style={parallaxActive ? { y: portraitY } : undefined}
        {...(animate
          ? {
              initial: { opacity: 0, scale: 1.02 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.88, delay: 0.04, ease: EASE_EDITORIAL },
            }
          : {})}
      >
        <img
          src={heroContent.founder.imageSrc}
          alt={heroContent.founder.imageAlt}
          className={styles.portraitImg}
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      {/* Lower Darkness Scrim integrating portrait seamlessly into foreground stage */}
      <div className={styles.lowerShadowScrim} aria-hidden="true" />

      {/* Foreground Stage: Narrative Left · Personal Honours Center · Case Outcomes Right */}
      <div className={`vlegal-container ${styles.editorialStage}`}>
        <div className={styles.copyCluster}>
          <motion.p className={styles.editorialLabel} {...fadeUp(0.1)}>
            {heroContent.label}
          </motion.p>

          <motion.p className={styles.subheadline} {...fadeUp(0.16)}>
            {heroContent.subheadline}
          </motion.p>

          <motion.p className={styles.description} {...fadeUp(0.22)}>
            {heroContent.description}
          </motion.p>

          <motion.div className={styles.ctaGroup} {...fadeUp(0.28)}>
            <Button
              variant="primary"
              href={discoverVlegalCta.href}
              external={discoverVlegalCta.external}
              onClick={
                !discoverVlegalCta.external
                  ? (e) => navigate(discoverVlegalCta.href, e)
                  : undefined
              }
              className={styles.primaryCta}
              icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
            >
              {discoverVlegalCta.label}
            </Button>

            <Button
              variant="editorialLink"
              href={consultationCta.href}
              external={consultationCta.external}
              onClick={
                !consultationCta.external
                  ? (e) => navigate(consultationCta.href, e)
                  : undefined
              }
              className={styles.secondaryCta}
            >
              {consultationCta.label}
            </Button>
          </motion.div>
        </div>

        {/* Distinct Personal Honours Column separated cleanly from legal case outcomes */}
        <motion.aside
          className={styles.honoursCluster}
          aria-label="Personal Awards and Recognition"
          {...fadeUp(0.26)}
        >
          <span className={styles.honoursKicker}>{personalHonoursSection.kicker}</span>
          <ul className={styles.honoursList}>
            {personalHonours.map((honour, idx) => (
              <motion.li
                key={honour.id}
                className={styles.honourItem}
                {...(animate
                  ? {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        duration: 0.56,
                        delay: 0.24 + idx * 0.075,
                        ease: EASE_EDITORIAL,
                      },
                    }
                  : {})}
              >
                <div className={styles.honourMain}>
                  <span className={styles.honourTitle}>{honour.title}</span>
                  <span className={styles.honourAttr}>{honour.attribution}</span>
                </div>
                <span className={styles.honourMeta}>
                  <span className={styles.honourYear}>{honour.year}</span>
                  <span className={styles.honourDesktopSep} aria-hidden="true">
                    {' '}
                    · {honour.attribution}
                  </span>
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.aside>

        <div className={styles.outcomesCluster}>
          <Achievements />
        </div>
      </div>
    </section>
  );
}
