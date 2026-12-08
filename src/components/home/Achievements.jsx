import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { heroRecognition } from '../../data/achievements';
import styles from './Achievements.module.css';

function renderFigure(figure) {
  const match = figure.match(/^(.*?)([+×])$/);
  if (!match) return figure;
  return (
    <>
      <span>{match[1]}</span>
      <span className={styles.figureGlyph}>{match[2]}</span>
    </>
  );
}

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();
  const isExport =
    typeof document !== 'undefined' && document.body?.classList.contains('is-export');
  const animate = !prefersReducedMotion && !isExport;

  const { kicker, featured, commendation } = heroRecognition;

  return (
    <div id="achievements" className={styles.ledgerSection} aria-label="Featured Recognition">
      <div className={styles.ledgerHeader}>
        <span className={styles.ledgerKicker}>{kicker}</span>
      </div>

      {/* Primary Featured Recognition: Falcons of Majlis */}
      <motion.article
        className={styles.featuredRecognition}
        {...(animate
          ? {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.58, delay: 0.24, ease: [0.22, 1, 0.36, 1] },
            }
          : {})}
      >
        <div className={styles.falconLockup}>
          <div className={styles.falconLogoWrap}>
            <img
              src={featured.logoSrc}
              alt={featured.logoAlt}
              className={styles.falconLogo}
              decoding="async"
            />
          </div>
          <div className={styles.falconCopy}>
            <span className={styles.falconSubtitle}>{featured.subtitle}</span>
            <h2 className={styles.falconTitle}>{featured.title}</h2>
          </div>
        </div>
        <p className={styles.featuredDesc}>{featured.description}</p>
      </motion.article>

      <div className={styles.sectionRule} aria-hidden="true" />

      {/* Supporting Recognition: 2x Dubai CID Commendations */}
      <motion.article
        className={styles.commendationRow}
        {...(animate
          ? {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.52, delay: 0.32, ease: [0.22, 1, 0.36, 1] },
            }
          : {})}
      >
        <div className={styles.commendationFigure}>{renderFigure(commendation.figure)}</div>
        <div className={styles.commendationCopy}>
          <h3 className={styles.commendationTitle}>{commendation.title}</h3>
          <p className={styles.commendationDesc}>{commendation.description}</p>
        </div>
      </motion.article>
    </div>
  );
}
