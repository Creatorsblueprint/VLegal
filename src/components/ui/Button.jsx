import React from 'react';
import styles from './Button.module.css';

export default function Button({
  variant = 'primary',
  href,
  external = false,
  type = 'button',
  onClick,
  icon = null,
  children,
  className = '',
  ariaLabel,
}) {
  const classes = [styles.btn, styles[variant] || styles.primary, className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
