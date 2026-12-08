import React from 'react';
import { ArrowRight } from 'lucide-react';
import { verifiedContact, footerNavigation, legalNotices } from '../../data/contact';
import { navigate } from '../../utils/router';
import { trackEmailCtaClick, trackPhoneClick } from '../../utils/analytics';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} aria-label="Footer">
      <div className={`vlegal-container ${styles.footerInner}`}>
        <div className={styles.topBand}>
          {/* Brand Crest Column */}
          <div className={styles.brandCol}>
            <a
              href="/"
              onClick={(e) => navigate('/', e)}
              className={styles.logoAnchor}
              aria-label="VLegal by Vishal Tinani home"
            >
              <img
                src="/branding/vlegal/vlegal-logo.png"
                alt="VLegal by Vishal Tinani"
                className={styles.logoImg}
                decoding="async"
              />
            </a>
            <p className={styles.firmSummary}>
              {verifiedContact.entityName}. Strategic UAE legal consultancy focused on
              commercial clarity, integrity, and protecting client interests.
            </p>
          </div>

          {/* Link & Office Grid */}
          <div className={styles.columns}>
            <div className={styles.col}>
              <span className={styles.colTitle}>Explore</span>
              <ul className={styles.linkList}>
                {footerNavigation.explore.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      onClick={
                        !item.external ? (e) => navigate(item.href, e) : undefined
                      }
                      className={styles.footerLink}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.col}>
              <span className={styles.colTitle}>Offices</span>
              <ul className={styles.officeList}>
                {verifiedContact.offices.map((office) => (
                  <li key={office.id} className={styles.officeItem}>
                    <span className={styles.officeCity}>{office.city}</span>
                    <span className={styles.officeAddress}>{office.address}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.col}>
              <span className={styles.colTitle}>Contact &amp; Connect</span>
              <ul className={styles.linkList}>
                <li>
                  <a
                    href={verifiedContact.phoneHref}
                    className={styles.footerLink}
                    onClick={() => trackPhoneClick('footer')}
                  >
                    {verifiedContact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={verifiedContact.primaryEmailHref}
                    className={styles.footerLink}
                    onClick={() => trackEmailCtaClick('Footer Primary Email', 'footer')}
                  >
                    {verifiedContact.primaryEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={verifiedContact.secondaryEmailHref}
                    className={styles.footerLink}
                    onClick={() => trackEmailCtaClick('Footer Secondary Email', 'footer')}
                  >
                    {verifiedContact.secondaryEmail}
                  </a>
                </li>
              </ul>

              <div className={styles.socialRow}>
                {verifiedContact.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <span>{social.label}</span>
                    <ArrowRight size={12} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Compliance Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>{legalNotices.copyright}</p>

          <div className={styles.legalActions}>
            <a
              href="/about-vlegal/vishal-tinani"
              onClick={(e) => navigate('/about-vlegal/vishal-tinani', e)}
              className={styles.legalAnchor}
            >
              Vishal Tinani Profile
            </a>
            <a
              href="/impact"
              onClick={(e) => navigate('/impact', e)}
              className={styles.legalAnchor}
            >
              Our Impact
            </a>
            <a
              href="/expertise"
              onClick={(e) => navigate('/expertise', e)}
              className={styles.legalAnchor}
            >
              Practice Directory
            </a>
            {footerNavigation.legalLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={!link.external ? (e) => navigate(link.href, e) : undefined}
                className={styles.legalAnchor}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
