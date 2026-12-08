import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { verifiedContact } from '../../data/contact';
import {
  DISTANCES,
  EditorialHeading,
  EditorialReveal,
  useAnchorHighlight,
  useMotionCapability,
} from '../../utils/motion';
import {
  getGeneralConsultationMailto,
  getServiceEnquiryMailto,
} from '../../utils/contactEmail';
import { trackEmailCtaClick, trackPhoneClick } from '../../utils/analytics';
import Button from '../ui/Button';
import styles from './Consultation.module.css';

export default function Consultation({ practiceArea = null }) {
  const sectionRef = useRef(null);
  const { shouldAnimate } = useMotionCapability();
  const isHighlighted = useAnchorHighlight('consultation', 1650);
  const consultationHref = practiceArea
    ? getServiceEnquiryMailto(practiceArea)
    : getGeneralConsultationMailto();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center 58%'],
  });
  const shadowCurtainOpacity = useTransform(scrollYProgress, [0, 1], [0.48, 0]);

  return (
    <section
      ref={sectionRef}
      id="consultation"
      className={`${styles.consultationSection} ${isHighlighted ? styles.isHighlighted : ''}`}
      data-highlighted={isHighlighted ? 'true' : 'false'}
      aria-labelledby="vlegal-consultation-heading"
    >
      {/* Controlled shadow curtain lifting gently to frame the final consultation stage */}
      {shouldAnimate && (
        <motion.div
          className={styles.shadowCurtain}
          aria-hidden="true"
          style={{ opacity: shadowCurtainOpacity }}
        />
      )}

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
            <Button
              variant="primary"
              href={consultationHref}
              external={false}
              onClick={() =>
                trackEmailCtaClick('Book a Consultation', 'consultation-band', practiceArea)
              }
              icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
            >
              Book a Consultation
            </Button>
          </div>
        </EditorialReveal>

        <EditorialReveal className={styles.directBar} delay={0.12} distance={DISTANCES.xs}>
          <a
            href={verifiedContact.phoneHref}
            className={styles.contactItem}
            onClick={() => trackPhoneClick('consultation-band')}
          >
            <span className={styles.contactIcon} aria-hidden="true">
              <Phone size={15} strokeWidth={1.6} />
            </span>
            <div>
              <span className={styles.contactLabel}>Telephone</span>
              <span className={styles.contactValue}>{verifiedContact.phoneDisplay}</span>
            </div>
          </a>

          <a
            href={verifiedContact.primaryEmailHref}
            className={styles.contactItem}
            onClick={() => trackEmailCtaClick('Direct Email', 'consultation-band', practiceArea)}
          >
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
