import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { verifiedContact } from '../../data/contact';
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
import Button from '../ui/Button';
import styles from './Consultation.module.css';

export default function Consultation() {
  const sectionRef = useRef(null);
  const { shouldAnimate, isMobile } = useMotionCapability();
  const isHighlighted = useAnchorHighlight('consultation', 1650);

  const parallaxActive = shouldAnimate && !isMobile;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const ambientY = useTransform(scrollYProgress, [0, 1], ['-24px', '24px']);
  const ambientOpacity = useTransform(scrollYProgress, [0, 0.4, 0.75, 1], [0.4, 0.95, 0.95, 0.55]);

  return (
    <section
      ref={sectionRef}
      id="consultation"
      className={`${styles.consultationSection} ${isHighlighted ? styles.isHighlighted : ''}`}
      data-highlighted={isHighlighted ? 'true' : 'false'}
      aria-labelledby="vlegal-consultation-heading"
    >
      {/* Scroll-driven architectural spotlight layer */}
      <motion.div
        className={styles.ambientLight}
        aria-hidden="true"
        style={parallaxActive ? { y: ambientY, opacity: ambientOpacity } : undefined}
      />

      <div className={`vlegal-container ${styles.consultationInner}`}>
        <EditorialReveal className={styles.centerStage} delay={0} distance={DISTANCES.sm}>
          <span className={styles.eyebrow}>LET&apos;S TALK</span>
          <EditorialHeading id="vlegal-consultation-heading" className={styles.heading} delay={0.05}>
            We&apos;re here to help.
          </EditorialHeading>
          <p className={styles.supporting}>
            Speak with our team about your legal needs.
          </p>

          <div className={styles.ctaWrap}>
            {shouldAnimate && (
              <motion.span
                className={styles.ctaIllumination}
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 0.95, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATIONS.slow, delay: 0.18, ease: EASE_EDITORIAL }}
              />
            )}
            <Button
              variant="primary"
              href={verifiedContact.consultationUrl}
              external={true}
              icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
            >
              Book a Consultation
            </Button>
          </div>
        </EditorialReveal>

        <EditorialReveal className={styles.directBar} delay={0.12} distance={DISTANCES.xs}>
          <a href={verifiedContact.phoneHref} className={styles.contactItem}>
            <span className={styles.contactIcon} aria-hidden="true">
              <Phone size={15} strokeWidth={1.6} />
            </span>
            <div>
              <span className={styles.contactLabel}>Telephone</span>
              <span className={styles.contactValue}>{verifiedContact.phoneDisplay}</span>
            </div>
          </a>

          <a href={verifiedContact.primaryEmailHref} className={styles.contactItem}>
            <span className={styles.contactIcon} aria-hidden="true">
              <Mail size={15} strokeWidth={1.6} />
            </span>
            <div>
              <span className={styles.contactLabel}>Direct Email</span>
              <span className={styles.contactValue}>{verifiedContact.primaryEmail}</span>
            </div>
          </a>

          <div className={styles.contactItem}>
            <span className={styles.contactIcon} aria-hidden="true">
              <MapPin size={15} strokeWidth={1.6} />
            </span>
            <div>
              <span className={styles.contactLabel}>UAE Offices</span>
              <span className={styles.contactValue}>Dubai &amp; Fujairah, UAE</span>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
