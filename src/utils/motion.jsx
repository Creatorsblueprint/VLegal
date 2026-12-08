import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ANCHOR_ARRIVE_EVENT } from './router';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
export const EASE_SOFT = [0.16, 1, 0.3, 1];

export const DURATIONS = {
  micro: 0.18,
  fast: 0.28,
  med: 0.48,
  editorial: 0.72,
  slow: 0.92,
};

export const DISTANCES = {
  xs: 10,
  sm: 14,
  md: 18,
  lg: 24,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14,
};

/**
 * Reports motion capabilities respecting prefers-reduced-motion, export mode, and mobile viewports.
 */
export function useMotionCapability() {
  const prefersReducedMotion = useReducedMotion();
  const isExport =
    typeof document !== 'undefined' && document.body?.classList.contains('is-export');

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 768px)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return {
    shouldAnimate: !prefersReducedMotion && !isExport,
    isMobile,
    prefersReducedMotion: Boolean(prefersReducedMotion),
    isExport: Boolean(isExport),
  };
}

/**
 * Temporarily marks a section as highlighted when navigated to via internal anchor links.
 */
export function useAnchorHighlight(sectionId, durationMs = 1850) {
  const [highlighted, setHighlighted] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionId) return undefined;

    const handleArrive = (event) => {
      if (event?.detail?.id !== sectionId) return;
      const isExport = document.body?.classList.contains('is-export');
      if (isExport) return;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setHighlighted(true);
      timerRef.current = setTimeout(() => {
        setHighlighted(false);
        timerRef.current = null;
      }, durationMs);
    };

    window.addEventListener(ANCHOR_ARRIVE_EVENT, handleArrive);
    return () => {
      window.removeEventListener(ANCHOR_ARRIVE_EVENT, handleArrive);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [sectionId, durationMs]);

  return highlighted;
}

/**
 * Restrained 14px-18px vertical editorial entrance revealed once upon entering viewport.
 */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  distance = DISTANCES.sm,
  as = 'div',
  ...rest
}) {
  const { shouldAnimate } = useMotionCapability();
  const Component = motion[as] || motion.div;

  if (!shouldAnimate) {
    const StaticTag = as;
    return (
      <StaticTag className={className} {...rest}>
        {children}
      </StaticTag>
    );
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATIONS.editorial, delay, ease: EASE_EDITORIAL }}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * Architectural masked line-rise heading reveal that preserves typography & HTML semantics.
 */
export function EditorialHeading({
  as = 'h2',
  id,
  className = '',
  delay = 0,
  children,
}) {
  const { shouldAnimate } = useMotionCapability();
  const HeadingTag = as;

  if (!shouldAnimate) {
    return (
      <HeadingTag id={id} className={className}>
        {children}
      </HeadingTag>
    );
  }

  return (
    <HeadingTag id={id} className={className} style={{ overflow: 'hidden' }}>
      <motion.span
        style={{ display: 'inline-block' }}
        initial={{ opacity: 0, y: '0.45em' }}
        whileInView={{ opacity: 1, y: '0em' }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATIONS.editorial, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </HeadingTag>
  );
}

/**
 * Hairline horizontal architectural divider revealing left-to-right once on scroll.
 */
export function EditorialRule({ className = '', delay = 0 }) {
  const { shouldAnimate } = useMotionCapability();

  if (!shouldAnimate) {
    return <div className={className} aria-hidden="true" />;
  }

  return (
    <motion.div
      className={className}
      aria-hidden="true"
      style={{ transformOrigin: 'left center' }}
      initial={{ opacity: 0.35, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
    />
  );
}
