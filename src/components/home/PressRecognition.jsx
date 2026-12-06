import React from 'react';
import { pressPublications } from '../../data/achievements';
import styles from './PressRecognition.module.css';

export default function PressRecognition() {
  return (
    <section className={styles.pressSection} aria-label="Media Recognition">
      <div className={`vlegal-container ${styles.pressInner}`}>
        <div className={styles.topRule} aria-hidden="true" />

        <div className={styles.pressRow}>
          <span className={styles.label}>As Featured In</span>

          <ul className={styles.publications}>
            {pressPublications.map((pub) => (
              <li key={pub.id} className={styles.pubItem}>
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
        </div>
      </div>
    </section>
  );
}
