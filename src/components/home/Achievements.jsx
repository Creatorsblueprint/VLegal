import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { verifiedAchievements } from '../../data/achievements';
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

  const featuredItem = verifiedAchievements.find((a) => a.featured) || verifiedAchievements[0];
  const secondaryItems = verifiedAchievements.filter((a) => a.id !== featuredItem.id);

  return (
    <div id="achievements" className={styles.ledgerSection} aria-label="Selected Case Outcomes">
      <div className={styles.ledgerHeader}>
        <span className={styles.ledgerKicker}>Selected Case Outcomes</span>
      </div>

      {/* Primary Featured Outcome: AED 55M+ */}
      <motion.article
        className={styles.featuredOutcome}
        {...(animate
          ? {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.58, delay: 0.24, ease: [0.22, 1, 0.36, 1] },
            }
          : {})}
      >
        <div className={styles.featuredFigureRow}>
          <span className={styles.featuredFigure}>{renderFigure(featuredItem.figure)}</span>
        </div>
        <h2 className={styles.featuredTitle}>{featuredItem.title}</h2>
        <p className={styles.featuredDesc}>{featuredItem.description}</p>
      </motion.article>

      <div className={styles.sectionRule} aria-hidden="true" />

      {/* Secondary Supporting Outcomes: AED 10.8M & 2x */}
      <div className={styles.secondaryRow}>
        {secondaryItems.map((item, idx) => (
          <motion.article
            key={item.id}
            className={styles.secondaryItem}
            {...(animate
              ? {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.52,
                    delay: 0.32 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }
              : {})}
          >
            <div className={styles.secondaryFigure}>{renderFigure(item.figure)}</div>
            <h3 className={styles.secondaryTitle}>{item.title}</h3>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
