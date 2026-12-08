import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Consultation from '../components/home/Consultation';
import Footer from '../components/layout/Footer';
import {
  legalDisclaimerDocument,
  privacyPolicyDocument,
} from '../data/legalDocuments';
import { verifiedContact } from '../data/contact';
import { navigate } from '../utils/router';
import styles from './LegalPage.module.css';

export default function LegalPage({ type = 'disclaimer' }) {
  const prefersReducedMotion = useReducedMotion();
  const isExport =
    typeof document !== 'undefined' && document.body?.classList.contains('is-export');
  const shouldAnimate = !prefersReducedMotion && !isExport;

  const doc =
    type === 'privacy' ? privacyPolicyDocument : legalDisclaimerDocument;

  const revealProps = (delay = 0) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
        }
      : {};

  const handleClauseJump = (event, clauseId) => {
    event.preventDefault();
    const target = document.getElementById(`clause-${clauseId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="vlegal-page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" className={`vlegal-main ${styles.pageMain}`}>
        {/* Heritage-Green Legal Hero Band */}
        <section className={styles.heroBand} aria-labelledby="vlegal-legal-heading">
          <div className={`vlegal-container ${styles.heroInner}`}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <a
                href="/"
                onClick={(e) => navigate('/', e)}
                className={styles.crumbLink}
              >
                Home
              </a>
              <span className={styles.crumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.crumbCurrent}>{doc.navLabel}</span>
            </nav>

            <motion.div className={styles.heroHeader} {...revealProps(0)}>
              <span className={styles.eyebrow}>{doc.eyebrow}</span>
              <h1 id="vlegal-legal-heading" className={styles.heroTitle}>
                {doc.title}
              </h1>
              <p className={styles.heroLead}>{doc.lead}</p>

              <div className={styles.metaRow}>
                <span>{doc.entity}</span>
                <span className={styles.metaDot} aria-hidden="true" />
                <span>{doc.jurisdiction}</span>
                <span className={styles.metaDot} aria-hidden="true" />
                <span>Updated {doc.lastUpdated}</span>
              </div>

              <div
                className={styles.docSwitcher}
                role="navigation"
                aria-label="Legal and compliance documents"
              >
                <a
                  href={legalDisclaimerDocument.route}
                  onClick={(e) => navigate(legalDisclaimerDocument.route, e)}
                  className={`${styles.switchTab} ${
                    doc.id === 'disclaimer' ? styles.switchTabActive : ''
                  }`}
                  aria-current={doc.id === 'disclaimer' ? 'page' : undefined}
                >
                  Legal Disclaimer
                </a>
                <a
                  href={privacyPolicyDocument.route}
                  onClick={(e) => navigate(privacyPolicyDocument.route, e)}
                  className={`${styles.switchTab} ${
                    doc.id === 'privacy' ? styles.switchTabActive : ''
                  }`}
                  aria-current={doc.id === 'privacy' ? 'page' : undefined}
                >
                  Privacy Policy
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Warm Ivory Editorial Reading Band */}
        <section className={styles.documentBand} aria-label={doc.navLabel}>
          <div className={`vlegal-container ${styles.documentGrid}`}>
            {/* Sticky Left Table of Contents & Verified Contact Summary */}
            <aside className={styles.tocColumn} aria-label="Document Contents">
              <div className={styles.tocCard}>
                <span className={styles.tocKicker}>CONTENTS</span>
                <nav className={styles.tocList} aria-label="Clause navigation">
                  {doc.clauses.map((clause) => (
                    <a
                      key={clause.id}
                      href={`#clause-${clause.id}`}
                      onClick={(e) => handleClauseJump(e, clause.id)}
                      className={styles.tocLink}
                    >
                      <span className={styles.tocNum}>{clause.number}</span>
                      <span className={styles.tocHeading}>{clause.heading}</span>
                    </a>
                  ))}
                </nav>

                <div className={styles.contactCard}>
                  <span className={styles.tocKicker}>FIRM CONTACT</span>
                  <p className={styles.contactFirm}>{verifiedContact.entityName}</p>
                  <div className={styles.contactLinks}>
                    <a href={verifiedContact.phoneHref} className={styles.contactAnchor}>
                      {verifiedContact.phoneDisplay}
                    </a>
                    <a href={verifiedContact.primaryEmailHref} className={styles.contactAnchor}>
                      {verifiedContact.primaryEmail}
                    </a>
                    <a href={verifiedContact.secondaryEmailHref} className={styles.contactAnchor}>
                      {verifiedContact.secondaryEmail}
                    </a>
                  </div>
                  <div className={styles.contactOffices}>
                    {verifiedContact.offices.map((office) => (
                      <div key={office.id} className={styles.officeBlock}>
                        <span className={styles.officeCity}>{office.city}</span>
                        <span className={styles.officeAddr}>{office.address}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Full Document Clauses */}
            <div className={styles.contentColumn}>
              {doc.clauses.map((clause) => (
                <article
                  key={clause.id}
                  id={`clause-${clause.id}`}
                  className={styles.clauseArticle}
                  aria-labelledby={`heading-${clause.id}`}
                >
                  <span className={styles.clauseNumber}>{clause.number}</span>
                  <h2 id={`heading-${clause.id}`} className={styles.clauseHeading}>
                    {clause.heading}
                  </h2>

                  <div className={styles.clauseBody}>
                    {clause.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx} className={styles.clauseParagraph}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {clause.bullets && clause.bullets.length > 0 && (
                    <ul className={styles.clauseBullets}>
                      {clause.bullets.map((item) => (
                        <li key={item} className={styles.clauseBulletItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}

              {/* Cross-link & Home Return Footer Bar */}
              <div className={styles.bottomActions}>
                <a
                  href="/"
                  onClick={(e) => navigate('/', e)}
                  className={styles.returnLink}
                >
                  <ArrowLeft size={15} strokeWidth={1.7} aria-hidden="true" />
                  <span>Return Home</span>
                </a>

                <a
                  href={doc.crossLink.href}
                  onClick={(e) => navigate(doc.crossLink.href, e)}
                  className={styles.crossLink}
                >
                  <span>{doc.crossLink.label}</span>
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <Consultation />
      </main>

      <Footer />
    </div>
  );
}
