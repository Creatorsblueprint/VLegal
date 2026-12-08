import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { consultationCta, directContact } from '../../data/navigation';
import { EASE_EDITORIAL, useMotionCapability } from '../../utils/motion';
import { trackEmailCtaClick, trackPhoneClick } from '../../utils/analytics';
import { navigate } from '../../utils/router';
import styles from './MobileConsultBar.module.css';

export default function MobileConsultBar() {
  const [visible, setVisible] = useState(false);
  const { shouldAnimate, isExport } = useMotionCapability();

  useEffect(() => {
    if (typeof window === 'undefined' || isExport) return undefined;

    let heroVisible = true;
    let footerOrConsultVisible = false;

    const syncVisibility = () => {
      const isCompact = window.innerWidth <= 960;
      setVisible(isCompact && !heroVisible && !footerOrConsultVisible);
    };

    const heroEl = document.querySelector('section[aria-labelledby="vlegal-hero-heading"]');
    const consultEl = document.getElementById('consultation');
    const footerEl = document.querySelector('footer[aria-label="Footer"]');

    if (!('IntersectionObserver' in window) || !heroEl) {
      return undefined;
    }

    const heroObserver = new IntersectionObserver(
      (entries) => {
        heroVisible = entries.some((e) => e.isIntersecting);
        syncVisibility();
      },
      { threshold: 0.08 }
    );
    heroObserver.observe(heroEl);

    const endStates = new Map();
    const endObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          endStates.set(entry.target, entry.isIntersecting);
        });
        footerOrConsultVisible = Array.from(endStates.values()).some(Boolean);
        syncVisibility();
      },
      { threshold: 0.05 }
    );

    if (consultEl) endObserver.observe(consultEl);
    if (footerEl) endObserver.observe(footerEl);

    window.addEventListener('resize', syncVisibility, { passive: true });
    syncVisibility();

    return () => {
      heroObserver.disconnect();
      endObserver.disconnect();
      window.removeEventListener('resize', syncVisibility);
    };
  }, [isExport]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.barWrap}
          role="region"
          aria-label="Quick consultation bar"
          initial={shouldAnimate ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldAnimate ? { opacity: 0, y: 20 } : undefined}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
        >
          <div className={styles.barInner}>
            <a
              href={directContact.phoneHref}
              className={styles.phoneBtn}
              aria-label={`Call ${directContact.phoneLabel}`}
              onClick={() => trackPhoneClick('mobile-consult-bar')}
            >
              <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
            </a>

            <a
              href={consultationCta.href}
              className={styles.consultBtn}
              onClick={() => trackEmailCtaClick(consultationCta.label, 'mobile-consult-bar')}
            >
              <span>{consultationCta.label}</span>
              <ArrowRight size={14} strokeWidth={1.8} className={styles.btnArrow} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
