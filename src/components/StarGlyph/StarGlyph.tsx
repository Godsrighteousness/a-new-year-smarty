import { useId } from 'react';

interface StarGlyphProps {
  size?: number;
  className?: string;
}

/**
 * Minimalist 4-point celestial star glyph with delicate secondary rays.
 * Decorative by default — wrap interactive labels on the parent button/link.
 */
export function StarGlyph({ size = 24, className }: StarGlyphProps) {
  const gradId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5D9" />
          <stop offset="48%" stopColor="#DFBF7D" />
          <stop offset="100%" stopColor="#EBBF45" />
        </linearGradient>
      </defs>
      {/* Delicate diagonal secondary rays */}
      <path
        d="M32 16L34.4 29.6L48 32L34.4 34.4L32 48L29.6 34.4L16 32L29.6 29.6L32 16Z"
        fill="#EBD29B"
        fillOpacity="0.45"
        transform="rotate(45 32 32)"
      />
      {/* Primary four-point golden star */}
      <path
        d="M32 3C33.8 20.5 39.5 28.2 61 32C39.5 35.8 33.8 43.5 32 61C30.2 43.5 24.5 35.8 3 32C24.5 28.2 30.2 20.5 32 3Z"
        fill={`url(#${gradId})`}
      />
      <circle cx="32" cy="32" r="3.4" fill="#FFF9EA" />
    </svg>
  );
}
