import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ArrowRight, Phone, Mail } from 'lucide-react';
import { navItems, consultationCta, directContact } from '../../data/navigation';
import { navigate } from '../../utils/router';
import { isMailtoHref } from '../../utils/contactEmail';
import { trackEmailCtaClick, trackPhoneClick } from '../../utils/analytics';
import Button from '../ui/Button';
import styles from './MobileMenu.module.css';

export default function MobileMenu({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (e, href) => {
    if (isMailtoHref(href)) {
      trackEmailCtaClick(consultationCta.label, 'mobile-menu');
      onClose();
      return;
    }
    if (href.startsWith('#') || href.startsWith('/')) {
      onClose();
      setTimeout(() => navigate(href), 140);
      e.preventDefault();
    } else {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="vlegal-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={styles.overlay}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.topBar}>
            <img
              src="/branding/vlegal/vlegal-logo.png"
              alt="VLegal by Vishal Tinani"
              className={styles.logo}
            />
            <button
              ref={closeBtnRef}
              type="button"
              className={styles.closeBtn}
              aria-label="Close navigation menu"
              onClick={onClose}
            >
              <X size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <nav className={styles.nav} aria-label="Mobile Navigation Links">
            <ul className={styles.list}>
              {navItems.map((item, idx) => (
                <li key={item.id} className={styles.listItem}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={styles.link}
                  >
                    <span className={styles.index}>0{idx + 1}</span>
                    <span className={styles.label}>{item.label}</span>
                    <ArrowRight size={17} strokeWidth={1.5} className={styles.arrow} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.footer}>
            <Button
              variant="primary"
              href={consultationCta.href}
              external={consultationCta.external}
              className={styles.fullCta}
              icon={<ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />}
              onClick={(e) => handleLinkClick(e, consultationCta.href)}
            >
              {consultationCta.label}
            </Button>

            <div className={styles.contactRow}>
              <a
                href={directContact.phoneHref}
                className={styles.contactLink}
                onClick={() => trackPhoneClick('mobile-menu')}
              >
                <Phone size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{directContact.phoneLabel}</span>
              </a>
              <a
                href={directContact.emailHref}
                className={styles.contactLink}
                onClick={() => trackEmailCtaClick('Mobile Menu Email', 'mobile-menu')}
              >
                <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{directContact.email}</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
