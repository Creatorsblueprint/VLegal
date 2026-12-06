import React from 'react';

export default function EditorialDivider({
  color = '#A6B9A2',
  lineColor = 'rgba(182, 187, 180, 0.16)',
  opacity = 1,
  className = '',
  style = {},
}) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        gap: '14px',
        opacity,
        ...style,
      }}
    >
      <span
        style={{
          flex: 1,
          height: '1px',
          background: `linear-gradient(to right, transparent, ${lineColor})`,
        }}
      />
      <svg
        width="7"
        height="7"
        viewBox="0 0 8 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M 4 0 L 8 4 L 4 8 L 0 4 Z" fill={color} fillOpacity="0.62" />
      </svg>
      <span
        style={{
          flex: 1,
          height: '1px',
          background: `linear-gradient(to left, transparent, ${lineColor})`,
        }}
      />
    </div>
  );
}
