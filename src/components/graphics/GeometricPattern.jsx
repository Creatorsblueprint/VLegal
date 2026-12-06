import React, { useId } from 'react';

export default function GeometricPattern({
  color = '#B6BBB4',
  accentColor = '#A6B9A2',
  opacity = 1,
  lineOpacity = 0.04,
  crossOpacity = 0.14,
  className = '',
  style = {},
}) {
  const patternId = useId().replace(/:/g, '');

  return (
    <svg
      aria-hidden="true"
      className={className}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity,
        ...style,
      }}
    >
      <defs>
        <pattern
          id={patternId}
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 96 0 L 0 0 0 96"
            fill="none"
            stroke={color}
            strokeWidth="0.6"
            strokeOpacity={lineOpacity}
          />
          <path
            d="M 0 -3 L 0 3 M -3 0 L 3 0"
            fill="none"
            stroke={accentColor}
            strokeWidth="0.8"
            strokeOpacity={crossOpacity}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
