import React from 'react';

export default function ArchitecturalFrame({
  color = '#A6B9A2',
  opacity = 0.48,
  strokeWidth = 1,
  cornerSize = 24,
  className = '',
  style = {},
}) {
  const cornerStyle = (pos) => ({
    position: 'absolute',
    width: `${cornerSize}px`,
    height: `${cornerSize}px`,
    pointerEvents: 'none',
    ...pos,
  });

  const renderCorner = (rotateDeg) => (
    <svg
      width={cornerSize}
      height={cornerSize}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ transform: `rotate(${rotateDeg}deg)` }}
    >
      <path
        d="M 4 26 L 4 4 L 26 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeOpacity={opacity}
      />
      <line
        x1="0"
        y1="4"
        x2="4"
        y2="4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeOpacity={opacity * 0.5}
      />
      <line
        x1="4"
        y1="0"
        x2="4"
        y2="4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeOpacity={opacity * 0.5}
      />
    </svg>
  );

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <span style={cornerStyle({ top: 0, left: 0 })}>{renderCorner(0)}</span>
      <span style={cornerStyle({ top: 0, right: 0 })}>{renderCorner(90)}</span>
      <span style={cornerStyle({ bottom: 0, right: 0 })}>{renderCorner(180)}</span>
      <span style={cornerStyle({ bottom: 0, left: 0 })}>{renderCorner(270)}</span>
    </div>
  );
}
