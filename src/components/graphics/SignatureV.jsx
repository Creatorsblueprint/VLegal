import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function SignatureV({
  color = '#A6B9A2',
  secondaryColor = '#F2F0E8',
  opacity = 1,
  strokeWidth = 1.25,
  scale = 1,
  animate = true,
  className = '',
  style = {},
}) {
  const prefersReducedMotion = useReducedMotion();
  const isExport =
    typeof document !== 'undefined' && document.body?.classList.contains('is-export');
  const shouldAnimate = animate && !prefersReducedMotion && !isExport;

  const drawTransition = (delay = 0) => ({
    pathLength: { duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] },
    opacity: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
  });

  const PathEl = shouldAnimate ? motion.path : 'path';
  const LineEl = shouldAnimate ? motion.line : 'line';

  const animProps = (delay = 0, targetOpacity = 1) =>
    shouldAnimate
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: targetOpacity },
          transition: drawTransition(delay),
        }
      : { opacity: targetOpacity };

  return (
    <svg
      viewBox="0 0 420 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={{
        opacity,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: 'center center',
        ...style,
      }}
    >
      {/* Vertical Plumb Axis */}
      <LineEl
        x1="210"
        y1="20"
        x2="210"
        y2="424"
        stroke={color}
        strokeWidth={Math.max(0.5, strokeWidth * 0.4)}
        strokeDasharray="3 6"
        {...animProps(0.05, 0.2)}
      />

      {/* Wide Shoulder Datum Hairlines */}
      <LineEl
        x1="26"
        y1="44"
        x2="90"
        y2="44"
        stroke={color}
        strokeWidth={Math.max(0.65, strokeWidth * 0.68)}
        {...animProps(0.12, 0.42)}
      />
      <LineEl
        x1="330"
        y1="44"
        x2="394"
        y2="44"
        stroke={color}
        strokeWidth={Math.max(0.65, strokeWidth * 0.68)}
        {...animProps(0.12, 0.42)}
      />

      {/* Outer Whisper Ivory Axes */}
      <PathEl
        d="M 22 70 L 194 410"
        stroke={secondaryColor}
        strokeWidth={Math.max(0.5, strokeWidth * 0.48)}
        strokeLinecap="square"
        {...animProps(0.28, 0.14)}
      />
      <PathEl
        d="M 398 70 L 226 410"
        stroke={secondaryColor}
        strokeWidth={Math.max(0.5, strokeWidth * 0.48)}
        strokeLinecap="square"
        {...animProps(0.28, 0.14)}
      />

      {/* Primary Twin Architectural V Bevels, Expanded Aperture */}
      <PathEl
        d="M 42 44 L 210 396"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        {...animProps(0.1, 0.58)}
      />
      <PathEl
        d="M 378 44 L 210 396"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        {...animProps(0.14, 0.58)}
      />

      {/* Nested Parallel Echo Hairlines */}
      <PathEl
        d="M 72 44 L 210 338"
        stroke={color}
        strokeWidth={Math.max(0.65, strokeWidth * 0.6)}
        strokeLinecap="square"
        {...animProps(0.22, 0.34)}
      />
      <PathEl
        d="M 348 44 L 210 338"
        stroke={color}
        strokeWidth={Math.max(0.65, strokeWidth * 0.6)}
        strokeLinecap="square"
        {...animProps(0.26, 0.34)}
      />

      {/* Inner Architectural Diamond Facet */}
      <PathEl
        d="M 148 158 L 210 90 L 272 158 L 210 250 Z"
        stroke={color}
        strokeWidth={Math.max(0.65, strokeWidth * 0.6)}
        strokeLinejoin="miter"
        {...animProps(0.36, 0.24)}
      />

      {/* Apex & Vertex Precision Nodes */}
      <circle cx="210" cy="396" r="2.2" fill={color} fillOpacity="0.72" />
      <circle cx="210" cy="90" r="1.6" fill={color} fillOpacity="0.46" />
    </svg>
  );
}
