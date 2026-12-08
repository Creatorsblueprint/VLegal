import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { navItems, consultationCta } from '../../data/navigation';
import { navigate } from '../../utils/router';
import { isMailtoHref } from '../../utils/contactEmail';
import { trackEmailCtaClick } from '../../utils/analytics';
import MobileMenu from './MobileMenu';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('');

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      setPastHero(y > Math.max(420, window.innerHeight * 0.7));
    };
    onScroll();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    const sectionIds = ['recognition', 'impact', 'expertise', 'consultation'];
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.1, 0.35] }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleAnchorClick = (e, href) => {
    if (isMailtoHref(href)) {
      trackEmailCtaClick(consultationCta.label, 'navbar');
      return;
    }
    if (href.startsWith('#') || href.startsWith('/')) {
      navigate(href, e);
    }
  };

  const isNavItemActive = (item) => {
    if (item.id === 'highlights' && activeSectionId === 'recognition') return true;
    if (item.id === 'about' && activeSectionId === 'impact') return true;
    if (item.id === 'expertise' && activeSectionId === 'expertise') return true;
    if (item.id === 'expertise' && typeof window !== 'undefined' && window.location.pathname.startsWith('/expertise')) {
      return true;
    }
    return false;
  };

  const leftItems = navItems.slice(0, 2);
  const rightItems = navItems.slice(2);

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ''} ${
          pastHero ? styles.headerPastHero : ''
        }`}
        id="top"
      >
        <div className={`vlegal-container ${styles.inner}`}>
          {/* Left Architectural Overlay Cluster: Authentic Gold Logo + Primary Links */}
          <div className={styles.leftCluster}>
            <a
              href="/"
              onClick={(e) => handleAnchorClick(e, '/')}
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
                      className={`${styles.navLink} ${isNavItemActive(item) ? styles.navLinkActive : ''}`}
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
                      className={`${styles.navLink} ${isNavItemActive(item) ? styles.navLinkActive : ''}`}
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
              onClick={(e) => handleAnchorClick(e, consultationCta.href)}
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
