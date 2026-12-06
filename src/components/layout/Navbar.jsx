import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { navItems, consultationCta } from '../../data/navigation';
import MobileMenu from './MobileMenu';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [mobileOpen]);

  const handleAnchorClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const leftItems = navItems.slice(0, 2);
  const rightItems = navItems.slice(2);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`} id="top">
        <div className={`vlegal-container ${styles.inner}`}>
          {/* Left Architectural Overlay Cluster: Authentic Gold Logo + Primary Links */}
          <div className={styles.leftCluster}>
            <a
              href="#top"
              onClick={(e) => handleAnchorClick(e, '#top')}
              className={styles.brandLink}
              aria-label="VLegal by Vishal Tinani, Home"
            >
              <img
                src="/branding/vlegal/vlegal-logo.png"
                alt="VLegal by Vishal Tinani"
                className={styles.logo}
              />
            </a>

            <span className={styles.clusterSep} aria-hidden="true" />

            <nav className={styles.clusterNav} aria-label="Firm Navigation">
              <ul className={styles.navList}>
                {leftItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className={styles.navLink}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Open Center Passage allowing Vishal's portrait to extend into the top canvas */}
          <div className={styles.centerPassage} aria-hidden="true" />

          {/* Right Architectural Overlay Cluster: Outcomes, Insights & Consultation Link */}
          <div className={styles.rightCluster}>
            <nav className={styles.clusterNav} aria-label="Insights and Outcomes Navigation">
              <ul className={styles.navList}>
                {rightItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className={styles.navLink}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href={consultationCta.href}
              target={consultationCta.external ? '_blank' : undefined}
              rel={consultationCta.external ? 'noopener noreferrer' : undefined}
              className={styles.navConsultLink}
            >
              <span>{consultationCta.label}</span>
              <ArrowRight size={13} strokeWidth={1.75} className={styles.navArrow} aria-hidden="true" />
            </a>

            <button
              type="button"
              className={styles.mobileToggle}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="vlegal-mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <span className={styles.burgerLines} aria-hidden="true">
                <span className={styles.burgerTop} />
                <span className={styles.burgerBot} />
              </span>
            </button>
          </div>
        </div>

        {/* Subtle split hairline rule fading out behind the center portrait sky */}
        <div className={`vlegal-container ${styles.splitRuleWrap}`} aria-hidden="true">
          <div className={styles.splitRule} />
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
