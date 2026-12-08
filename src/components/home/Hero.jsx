import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { heroContent, personalHonoursSection, personalHonours } from '../../data/achievements';
import { discoverVlegalCta, consultationCta } from '../../data/navigation';
import { EASE_EDITORIAL, useMotionCapability } from '../../utils/motion';
import { isMailtoHref } from '../../utils/contactEmail';
import { trackEmailCtaClick } from '../../utils/analytics';
import { navigate } from '../../utils/router';
import Button from '../ui/Button';
import Achievements from './Achievements';
import styles from './Hero.module.css';

export default function Hero() {
  const heroRef = useRef(null);
  const { shouldAnimate, isMobile } = useMotionCapability();
  const isDesktopScroll = shouldAnimate && !isMobile;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Layer 01: Textured atmospheric background (deep lag, gradual dim on exit)
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.36]);
  const mobileBgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.58]);

  // Layer 02: Directional studio lighting dims & architectural exit veil rises
  const lightOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.12, 0.12]);
  const lightY = useTransform(scrollYProgress, [0, 1], ['0px', '36px']);
  const exitShadowOpacity = useTransform(scrollYProgress, [0, 0.22, 0.96, 1], [0, 0, 0.78, 0.78]);
  const mobileExitShadowOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0, 0, 0.45]);

  // Layer 03: Oversized VISHAL TINANI typography recedes cleanly between wall & portrait
  const monumentScale = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.955, 0.955]);
  const monumentOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.1, 0.1]);
  const monumentFirstY = useTransform(scrollYProgress, [0, 0.85, 1], ['0px', '76px', '76px']);
  const monumentFirstX = useTransform(scrollYProgress, [0, 0.85, 1], ['0px', '-28px', '-28px']);
  const monumentLastY = useTransform(scrollYProgress, [0, 0.85, 1], ['0px', '56px', '56px']);
  const monumentLastX = useTransform(scrollYProgress, [0, 0.85, 1], ['0px', '28px', '28px']);
  const mobileMonumentY = useTransform(scrollYProgress, [0, 1], ['0px', '-10px']);
  const mobileMonumentOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.45, 0.45]);

  // Layer 04: Vishal's portrait stays the calm focal anchor through early scroll
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0px', '44px']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.032]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.42, 1], [1, 1, 0.34]);
  const mobilePortraitY = useTransform(scrollYProgress, [0, 1], ['0px', '18px']);
  const mobilePortraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.015]);
  const mobilePortraitOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1, 0.68]);

  // Layer 05: Foreground supporting content & recognition leads gently ahead of the portrait
  const stageY = useTransform(scrollYProgress, [0, 0.8, 1], ['0px', '-30px', '-30px']);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.12, 0.75, 1], [1, 1, 0.08, 0.08]);
  const mobileStageOpacity = useTransform(scrollYProgress, [0, 0.35, 0.95, 1], [1, 1, 0.55, 0.55]);

  const fadeUp = (delay = 0) =>
    shouldAnimate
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
      {/* LAYER 01: Textured Heritage-Olive Monolithic Atmospheric Background */}
      <motion.div
        data-hero-layer="background"
        className={styles.atmosphereLayer}
        aria-hidden="true"
        style={
          isDesktopScroll
            ? { y: bgY, scale: bgScale, opacity: bgOpacity }
            : shouldAnimate
              ? { opacity: mobileBgOpacity }
              : undefined
        }
      >
        <motion.div
          className={styles.studioBackdrop}
          {...(shouldAnimate
            ? {
                initial: { opacity: 0, scale: 1.045 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.95, ease: EASE_EDITORIAL },
              }
            : {})}
        />
      </motion.div>

      {/* LAYER 02: Directional Studio Lighting, Peripheral Vignette & Exit Shadow Veil */}
      <motion.div
        data-hero-layer="lighting"
        className={styles.lightingLayer}
        aria-hidden="true"
        style={isDesktopScroll ? { y: lightY, opacity: lightOpacity } : undefined}
      />

      <div className={styles.peripheralVignette} aria-hidden="true" />

      {/* LAYER 03: Oversized VISHAL TINANI Typography Plane */}
      <div className={`vlegal-container ${styles.monumentWrap}`}>
        <motion.h1
          data-hero-layer="typography"
          id="vlegal-hero-heading"
          className={styles.monumentH1}
          style={
            isDesktopScroll
              ? { scale: monumentScale, opacity: monumentOpacity }
              : shouldAnimate
                ? { y: mobileMonumentY, opacity: mobileMonumentOpacity }
                : undefined
          }
        >
          <motion.span
            className={`${styles.monumentLineClip} ${styles.monumentFirst}`}
            style={isDesktopScroll ? { y: monumentFirstY, x: monumentFirstX } : undefined}
          >
            <motion.span
              className={styles.monumentLineInner}
              {...(shouldAnimate
                ? {
                    initial: { opacity: 0, y: '28%', x: isMobile ? 0 : -14 },
                    animate: { opacity: 1, y: '0%', x: 0 },
                    transition: { duration: 0.82, delay: 0.1, ease: EASE_EDITORIAL },
                  }
                : {})}
            >
              {heroContent.headlineLine1}
            </motion.span>
          </motion.span>

          <motion.span
            className={`${styles.monumentLineClip} ${styles.monumentLast}`}
            style={isDesktopScroll ? { y: monumentLastY, x: monumentLastX } : undefined}
          >
            <motion.span
              className={styles.monumentLineInner}
              {...(shouldAnimate
                ? {
                    initial: { opacity: 0, y: '28%', x: isMobile ? 0 : 14 },
                    animate: { opacity: 1, y: '0%', x: 0 },
                    transition: { duration: 0.82, delay: 0.18, ease: EASE_EDITORIAL },
                  }
                : {})}
            >
              {heroContent.headlineLine2}
              <span className={styles.mobilePeriod} aria-hidden="true">
                .
              </span>
            </motion.span>
          </motion.span>
        </motion.h1>
      </div>

      <div className={styles.filmGrain} aria-hidden="true" />

      {/* LAYER 04: Dominant Full-Bleed Portrait Plane */}
      <motion.div
        data-hero-layer="portrait"
        className={styles.portraitLayer}
        style={
          isDesktopScroll
            ? { y: portraitY, scale: portraitScale, opacity: portraitOpacity }
            : shouldAnimate
              ? {
                  y: mobilePortraitY,
                  scale: mobilePortraitScale,
                  opacity: mobilePortraitOpacity,
                }
              : undefined
        }
      >
        <motion.img
          src={heroContent.founder.imageSrc}
          alt={heroContent.founder.imageAlt}
          className={styles.portraitImg}
          fetchPriority="high"
          decoding="async"
          {...(shouldAnimate
            ? {
                initial: { opacity: 0, y: 18, scale: 1.022 },
                animate: { opacity: 1, y: 0, scale: 1 },
                transition: { duration: 0.9, delay: 0.05, ease: EASE_EDITORIAL },
              }
            : {})}
        />
      </motion.div>

      {/* Lower Darkness Scrim integrating portrait seamlessly into foreground stage */}
      <div className={styles.lowerShadowScrim} aria-hidden="true" />

      {/* Scroll-driven Exit Shadow Curtain dimming portrait & hero into chapter two */}
      <motion.div
        data-hero-layer="exit-veil"
        className={styles.exitShadowVeil}
        aria-hidden="true"
        style={
          shouldAnimate
            ? { opacity: isDesktopScroll ? exitShadowOpacity : mobileExitShadowOpacity }
            : { opacity: 0 }
        }
      />

      {/* LAYER 05: Foreground Editorial Stage (Narrative, Personal Honours, Recognition) */}
      <motion.div
        data-hero-layer="stage"
        className={`vlegal-container ${styles.editorialStage}`}
        style={
          isDesktopScroll
            ? { y: stageY, opacity: stageOpacity }
            : shouldAnimate
              ? { opacity: mobileStageOpacity }
              : undefined
        }
      >
        <div className={styles.copyCluster}>
          <motion.p className={styles.editorialLabel} {...fadeUp(0.22)}>
            {heroContent.label}
          </motion.p>

          <motion.p className={styles.subheadline} {...fadeUp(0.28)}>
            {heroContent.subheadline}
          </motion.p>

          <motion.p className={styles.description} {...fadeUp(0.34)}>
            {heroContent.description}
          </motion.p>

          {/* CTAs remain immediately interactive without waiting on decorative gates */}
          <motion.div className={styles.ctaGroup} {...fadeUp(0.38)}>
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
              onClick={(e) => {
                if (isMailtoHref(consultationCta.href)) {
                  trackEmailCtaClick(consultationCta.label, 'hero');
                } else if (!consultationCta.external) {
                  navigate(consultationCta.href, e);
                }
              }}
              className={styles.secondaryCta}
            >
              {consultationCta.label}
            </Button>
          </motion.div>
        </div>

        {/* Personal Honours Column */}
        <motion.aside
          className={styles.honoursCluster}
          aria-label="Personal Awards and Recognition"
          {...fadeUp(0.3)}
        >
          <span className={styles.honoursKicker}>{personalHonoursSection.kicker}</span>
          <ul className={styles.honoursList}>
            {personalHonours.map((honour, idx) => (
              <motion.li
                key={honour.id}
                className={styles.honourItem}
                {...(shouldAnimate
                  ? {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        duration: 0.56,
                        delay: 0.34 + idx * 0.08,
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
      </motion.div>
    </section>
  );
}
