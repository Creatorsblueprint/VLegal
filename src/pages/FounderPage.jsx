import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Consultation from '../components/home/Consultation';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import {
  heroRecognition,
  personalHonours,
  pressPublications,
} from '../data/achievements';
import { firmPhilosophy, teamProfiles } from '../data/team';
import { practiceDetails } from '../data/services';
import { featuredImpactStories } from '../data/caseStudies';
import { verifiedContact } from '../data/contact';
import { getGeneralConsultationMailto } from '../utils/contactEmail';
import { trackEmailCtaClick } from '../utils/analytics';
import { EASE_EDITORIAL, useMotionCapability } from '../utils/motion';
import { navigate } from '../utils/router';
import styles from './FounderPage.module.css';

export default function FounderPage() {
  const { shouldAnimate } = useMotionCapability();
  const vishal = teamProfiles.find((p) => p.id === 'vishal-tinani');
  const highlightedPractices = practiceDetails.slice(0, 6);

  const revealProps = (delay = 0) =>
    shouldAnimate
      ? {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE_EDITORIAL },
        }
      : {};

  return (
    <div className="vlegal-page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" className={`vlegal-main ${styles.pageMain}`}>
        {/* Heritage-Green Founder Hero Band */}
        <section className={styles.heroBand} aria-labelledby="vlegal-founder-heading">
          <div className={`vlegal-container ${styles.heroInner}`}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <a href="/" onClick={(e) => navigate('/', e)} className={styles.crumbLink}>
                Home
              </a>
              <span className={styles.crumbSep} aria-hidden="true">
                /
              </span>
              <span className={styles.crumbCurrent}>Vishal Tinani</span>
            </nav>

            <div className={styles.heroGrid}>
              <motion.div className={styles.heroCopy} {...revealProps(0)}>
                <span className={styles.eyebrow}>FOUNDER &amp; MANAGING PARTNER</span>
                <h1 id="vlegal-founder-heading" className={styles.heroTitle}>
                  Vishal Tinani.
                </h1>
                <p className={styles.heroSubtitle}>
                  Registered Legal Consultant in Dubai &amp; Advocate leading {firmPhilosophy.entityName}.
                </p>
                <p className={styles.heroOverview}>{vishal?.summary}</p>
                <p className={styles.heroPhilosophy}>{firmPhilosophy.positioning}</p>

                <div className={styles.heroActions}>
                  <Button
                    variant="primary"
                    href={getGeneralConsultationMailto()}
                    external={false}
                    onClick={() => trackEmailCtaClick({ placement: 'founder-hero' })}
                    icon={<ArrowRight size={15} strokeWidth={1.85} aria-hidden="true" />}
                  >
                    Book a Consultation
                  </Button>
                  <Button
                    variant="editorialLink"
                    href="/impact"
                    onClick={(e) => navigate('/impact', e)}
                  >
                    Explore Our Impact
                  </Button>
                </div>
              </motion.div>

              <motion.figure className={styles.portraitStage} {...revealProps(0.08)}>
                <img
                  src="/images/founder/vishal-hero-cutout.webp"
                  alt="Vishal Tinani, Founder and Managing Partner of VLegal in Dubai"
                  className={styles.portraitImg}
                  fetchPriority="high"
                  decoding="async"
                />
              </motion.figure>
            </div>
          </div>
        </section>

        {/* Warm Ivory Band: Admissions, Principles & Humanitarian Recognition */}
        <section className={styles.ivoryBand} aria-label="Credentials and Recognition">
          <div className={`vlegal-container ${styles.credentialsGrid}`}>
            <div className={styles.credColumn}>
              <span className={styles.ivoryEyebrow}>QUALIFICATIONS &amp; MANDATE</span>
              <h2 className={styles.ivoryHeading}>Professional Standing &amp; Ethos.</h2>
              <p className={styles.ivoryText}>{firmPhilosophy.regulatoryNote}</p>

              <div className={styles.listGroup}>
                <h3 className={styles.subTitle}>Admissions &amp; Registrations</h3>
                <ul className={styles.ruledList}>
                  {vishal?.admissions.map((admission) => (
                    <li key={admission} className={styles.ruledItem}>
                      {admission}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.listGroup}>
                <h3 className={styles.subTitle}>Guiding Principles</h3>
                <ul className={styles.ruledList}>
                  {firmPhilosophy.principles.map((principle) => (
                    <li key={principle} className={styles.ruledItem}>
                      {principle}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.honoursColumn}>
              <span className={styles.ivoryEyebrow}>PUBLIC RECOGNITION</span>
              <h2 className={styles.ivoryHeading}>Honours &amp; Community Service.</h2>

              <div className={styles.recognitionCard}>
                <div className={styles.falconRow}>
                  <img
                    src={heroRecognition.featured.logoSrc}
                    alt={heroRecognition.featured.logoAlt}
                    className={styles.falconLogo}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <span className={styles.cardKicker}>{heroRecognition.featured.subtitle}</span>
                    <h3 className={styles.cardTitle}>{heroRecognition.featured.title}</h3>
                  </div>
                </div>
                <p className={styles.cardCopy}>{heroRecognition.featured.description}</p>
              </div>

              <ul className={styles.honourItems}>
                {personalHonours.map((honour) => (
                  <li key={honour.id} className={styles.honourEntry}>
                    <div>
                      <strong className={styles.honourName}>{honour.title}</strong>
                      <span className={styles.honourAttr}>{honour.attribution}</span>
                    </div>
                    <span className={styles.honourYear}>{honour.year}</span>
                  </li>
                ))}
                <li className={styles.honourEntry}>
                  <div>
                    <strong className={styles.honourName}>
                      2× {heroRecognition.commendation.title}
                    </strong>
                    <span className={styles.honourAttr}>
                      {heroRecognition.commendation.description}
                    </span>
                  </div>
                  <span className={styles.honourYear}>CID</span>
                </li>
              </ul>

              <div className={styles.socialConnect}>
                <span className={styles.ivoryEyebrow}>VERIFIED PROFILES</span>
                <div className={styles.socialLinks}>
                  {verifiedContact.socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.ivoryAnchor}
                    >
                      <span>
                        {social.label} ({social.handle})
                      </span>
                      <ArrowRight size={13} strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Band: Press Coverage, Impact & Practice Area Links */}
        <section className={styles.linksBand} aria-label="Practice Areas, Impact and Media">
          <div className={`vlegal-container ${styles.linksGrid}`}>
            <div className={styles.linkCol}>
              <span className={styles.eyebrow}>PUBLISHED MATTERS</span>
              <h2 className={styles.sectionTitle}>Our Impact &amp; Humanitarian Work</h2>
              <ul className={styles.linkStack}>
                {featuredImpactStories.map((story) => (
                  <li key={story.id}>
                    <a
                      href={story.href}
                      onClick={(e) => navigate(story.href, e)}
                      className={styles.darkRowLink}
                    >
                      <div>
                        <span className={styles.rowMeta}>{story.category}</span>
                        <span className={styles.rowTitle}>{story.headline}</span>
                      </div>
                      <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.linkCol}>
              <span className={styles.eyebrow}>ADVISORY SCOPE</span>
              <h2 className={styles.sectionTitle}>Key Practice Areas</h2>
              <ul className={styles.linkStack}>
                {highlightedPractices.map((practice) => (
                  <li key={practice.slug}>
                    <a
                      href={`/expertise/${practice.slug}`}
                      onClick={(e) => navigate(`/expertise/${practice.slug}`, e)}
                      className={styles.darkRowLink}
                    >
                      <div>
                        <span className={styles.rowMeta}>{practice.categoryTitle}</span>
                        <span className={styles.rowTitle}>{practice.title}</span>
                      </div>
                      <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.pressBlock}>
              <span className={styles.eyebrow}>VERIFIED PRESS FEATURES</span>
              <div className={styles.pressList}>
                {pressPublications.map((pub) => (
                  <a
                    key={pub.id}
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.pressAnchor}
                  >
                    <span>{pub.name}</span>
                    <ArrowRight size={13} strokeWidth={1.65} aria-hidden="true" />
                  </a>
                ))}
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
