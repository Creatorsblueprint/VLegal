import React from 'react';
import { motion } from 'framer-motion';
import { pressPublications } from '../../data/achievements';
import {
  DURATIONS,
  EASE_EDITORIAL,
  EditorialRule,
  VIEWPORT_ONCE,
  useAnchorHighlight,
  useMotionCapability,
} from '../../utils/motion';
import styles from './PressRecognition.module.css';

export default function PressRecognition() {
  const { shouldAnimate } = useMotionCapability();
  const isHighlighted = useAnchorHighlight('recognition', 1850);

  return (
    <section
      id="recognition"
      className={`${styles.pressSection} ${isHighlighted ? styles.isHighlighted : ''}`}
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

        <div className={styles.pressRow}>
          <span className={styles.label}>As Featured In</span>

          <ul className={styles.publications}>
            {pressPublications.map((pub, idx) => (
              <motion.li
                key={pub.id}
                className={styles.pubItem}
                style={{ '--pub-index': idx }}
                {...(shouldAnimate
                  ? {
                      initial: { opacity: 0, y: 10 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: VIEWPORT_ONCE,
                      transition: {
                        duration: DURATIONS.med,
                        delay: 0.06 + idx * 0.05,
                        ease: EASE_EDITORIAL,
                      },
                    }
                  : {})}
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
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
