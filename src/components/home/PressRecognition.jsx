import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { pressPublications } from '../../data/achievements';
import {
  EditorialRule,
  useAnchorHighlight,
  useMotionCapability,
} from '../../utils/motion';
import styles from './PressRecognition.module.css';

export default function PressRecognition() {
  const sentinelRef = useRef(null);
  const [isPinned, setIsPinned] = useState(false);
  const { shouldAnimate, isMobile, isExport } = useMotionCapability();
  const isHighlighted = useAnchorHighlight('recognition', 1850);

  const { scrollYProgress } = useScroll({
    target: sentinelRef,
    offset: ['start end', 'start 42%'],
  });
  const rowOpacity = useTransform(scrollYProgress, [0, 1], [0.72, 1]);
  const rowY = useTransform(scrollYProgress, [0, 1], [8, 0]);

  useEffect(() => {
    if (typeof window === 'undefined' || isExport || !sentinelRef.current) {
      setIsPinned(false);
      return undefined;
    }

    const updatePinned = () => {
      if (!sentinelRef.current) return;
      if (window.innerWidth <= 960) {
        setIsPinned(false);
        return;
      }
      const navOffset = window.innerWidth <= 1023 ? 58 : 78;
      const rect = sentinelRef.current.getBoundingClientRect();
      setIsPinned(rect.top <= navOffset);
    };

    updatePinned();
    window.addEventListener('scroll', updatePinned, { passive: true });
    window.addEventListener('resize', updatePinned, { passive: true });

    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        () => updatePinned(),
        {
          rootMargin: `-${window.innerWidth <= 1023 ? 58 : 78}px 0px 0px 0px`,
          threshold: [0, 1],
        }
      );
      observer.observe(sentinelRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', updatePinned);
      window.removeEventListener('resize', updatePinned);
    };
  }, [isExport]);

  return (
    <>
      <div ref={sentinelRef} className={styles.stickySentinel} aria-hidden="true" />
      <section
        id="recognition"
        className={`${styles.pressSection} ${isPinned ? styles.isPinned : ''} ${
          isHighlighted ? styles.isHighlighted : ''
        }`}
        data-pinned={isPinned ? 'true' : 'false'}
        data-highlighted={isHighlighted ? 'true' : 'false'}
        aria-label="Media Recognition"
      >
        {/* Directional architectural light sweep layer triggered on anchor arrival */}
        <div className={styles.illuminationSweep} aria-hidden="true" />

        <div className={`vlegal-container ${styles.pressInner}`}>
          <div className={styles.ruleTrack}>
            <EditorialRule className={styles.topRule} delay={0.05} />
            <span className={styles.ruleHighlight} aria-hidden="true" />
          </div>

          <motion.div
            className={styles.pressRow}
            style={
              shouldAnimate && !isPinned
                ? isMobile
                  ? { opacity: rowOpacity }
                  : { opacity: rowOpacity, y: rowY }
                : undefined
            }
          >
            <span className={styles.label}>As Featured In</span>

            <ul className={styles.publications}>
              {pressPublications.map((pub, idx) => (
                <li
                  key={pub.id}
                  className={styles.pubItem}
                  style={{ '--pub-index': idx }}
                >
                  <a
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.pubLink} ${styles[pub.styleVariant] || ''}`}
                    aria-label={`${pub.name} coverage of Vishal Tinani`}
                  >
                    {pub.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </>
  );
}
