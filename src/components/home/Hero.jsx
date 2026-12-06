import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { heroContent, personalHonoursSection, personalHonours } from '../../data/achievements';
import { discoverVlegalCta, consultationCta } from '../../data/navigation';
import Button from '../ui/Button';
import Achievements from './Achievements';
import styles from './Hero.module.css';

export default function Hero() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isExport =
    typeof document !== 'undefined' && document.body?.classList.contains('is-export');
  const animate = !prefersReducedMotion && !isExport;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Layered multi-plane scroll depth across backdrop, monumental typography & portrait
  const archY = useTransform(scrollYProgress, [0, 1], ['0px', '-18px']);
  const lightOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);
  const monumentFirstY = useTransform(scrollYProgress, [0, 1], ['0px', '34px']);
  const monumentLastY = useTransform(scrollYProgress, [0, 1], ['0px', '22px']);
  const monumentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0px', '14px']);

  const fadeUp = (delay = 0) =>
    animate
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] },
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
        style={animate ? { y: archY, opacity: lightOpacity } : undefined}
        {...(animate
          ? {
              initial: { opacity: 0, scale: 1.035 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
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
          style={animate ? { opacity: monumentOpacity } : undefined}
        >
          <motion.span
            className={styles.monumentFirst}
            style={animate ? { y: monumentFirstY } : undefined}
            {...(animate
              ? {
                  initial: { opacity: 0, x: -24 },
                  animate: { opacity: 1, x: 0 },
                  transition: { duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
                }
              : {})}
          >
            {heroContent.headlineLine1}
          </motion.span>
          <motion.span
            className={styles.monumentLast}
            style={animate ? { y: monumentLastY } : undefined}
            {...(animate
              ? {
                  initial: { opacity: 0, x: 24 },
                  animate: { opacity: 1, x: 0 },
                  transition: { duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] },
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
        style={animate ? { y: portraitY } : undefined}
        {...(animate
          ? {
              initial: { opacity: 0, scale: 1.02 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.88, delay: 0.04, ease: [0.22, 1, 0.36, 1] },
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
              className={styles.primaryCta}
              icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
            >
              {discoverVlegalCta.label}
            </Button>

            <Button
              variant="editorialLink"
              href={consultationCta.href}
              external={consultationCta.external}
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
            {personalHonours.map((honour) => (
              <li key={honour.id} className={styles.honourItem}>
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
              </li>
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
