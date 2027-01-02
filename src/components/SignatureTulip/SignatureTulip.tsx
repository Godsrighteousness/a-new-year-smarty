import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './SignatureTulip.module.css';

interface SignatureTulipProps {
  size?: number;
  ambient?: boolean;
  tilt?: number;
  className?: string;
}

/**
 * Layered dusty-rose & blush-champagne tulip honoring Smarty's favourite blossom.
 * Pure lightweight SVG with soft velvet gradients, emerald stem & leaves,
 * and subtle CSS 2.5D depth. Uses unique gradient IDs via useId().
 */
export function SignatureTulip({
  size = 176,
  ambient = false,
  tilt = 0,
  className,
}: SignatureTulipProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const petalBackId = `tl-back-${uid}`;
  const petalLeftId = `tl-left-${uid}`;
  const petalRightId = `tl-right-${uid}`;
  const petalCenterId = `tl-center-${uid}`;
  const stemId = `tl-stem-${uid}`;
  const leafLeftId = `tl-leaf-l-${uid}`;
  const leafRightId = `tl-leaf-r-${uid}`;

  const height = Math.round(size * 1.24);

  const svg = (
    <svg
      viewBox="0 0 200 248"
      fill="none"
      className={ambient ? styles.ambientSvg : styles.svg}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
      focusable="false"
    >
      <defs>
        <linearGradient id={petalBackId} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#EAD5A8" stopOpacity="0.92" />
          <stop offset="32%" stopColor="#D8A8AC" />
          <stop offset="100%" stopColor="#7C4655" />
        </linearGradient>

        <linearGradient id={petalLeftId} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#F5DDE0" />
          <stop offset="36%" stopColor="#D8A8AC" />
          <stop offset="76%" stopColor="#B9818F" />
          <stop offset="100%" stopColor="#6D3C4A" />
        </linearGradient>

        <linearGradient id={petalRightId} x1="0.85" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#F2D4D9" />
          <stop offset="38%" stopColor="#CFA0A8" />
          <stop offset="78%" stopColor="#AD7382" />
          <stop offset="100%" stopColor="#613341" />
        </linearGradient>

        <linearGradient id={petalCenterId} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FBF0EC" />
          <stop offset="22%" stopColor="#ECCED2" />
          <stop offset="62%" stopColor="#CE98A3" />
          <stop offset="100%" stopColor="#854E5E" />
        </linearGradient>

        <linearGradient id={stemId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5D8674" />
          <stop offset="52%" stopColor="#2E4C40" />
          <stop offset="100%" stopColor="#1A2D25" />
        </linearGradient>

        <linearGradient id={leafLeftId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6E9382" />
          <stop offset="48%" stopColor="#2F5143" />
          <stop offset="100%" stopColor="#182A23" />
        </linearGradient>

        <linearGradient id={leafRightId} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9FB49C" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#3B6151" />
          <stop offset="100%" stopColor="#192B23" />
        </linearGradient>
      </defs>

      {/* Emerald arching leaves */}
      <path
        d="M99 224 C84 186 58 158 34 128 C38 164 52 204 94 234 C97 231 98 228 99 224 Z"
        fill={`url(#${leafLeftId})`}
        fillOpacity="0.9"
      />
      <path
        d="M99 226 C72 192 50 166 36 132"
        stroke="rgba(159, 180, 156, 0.34)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      <path
        d="M104 228 C126 192 150 160 168 118 C164 162 146 204 106 238 C104 234 104 231 104 228 Z"
        fill={`url(#${leafRightId})`}
        fillOpacity="0.86"
      />
      <path
        d="M104 229 C130 194 149 162 166 122"
        stroke="rgba(234, 213, 168, 0.28)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Graceful curved emerald stem */}
      <path
        d="M100 109 C98 150 102 194 100 242"
        stroke={`url(#${stemId})`}
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M98.5 110 C96.5 150 100.5 194 98.5 240"
        stroke="rgba(159, 180, 156, 0.38)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Small emerald calyx hugging the bloom base */}
      <path
        d="M84 111 C92 122 108 122 116 111 C108 117 92 117 84 111 Z"
        fill="#263D34"
      />

      {/* Layered Tulip Blossom */}
      <g className={styles.bloom}>
        {/* Back inner petals peeking above */}
        <path
          d="M100 112 C80 98 73 60 88 30 C95 40 98 54 100 66 C102 54 105 40 112 30 C127 60 120 98 100 112 Z"
          fill={`url(#${petalBackId})`}
        />

        {/* Soft left cupped outer petal */}
        <path
          d="M99 114 C64 110 49 74 60 35 C74 44 86 64 99 114 Z"
          fill={`url(#${petalLeftId})`}
          stroke="rgba(234, 213, 168, 0.36)"
          strokeWidth="0.9"
        />

        {/* Soft right cupped outer petal */}
        <path
          d="M101 114 C136 110 151 74 140 35 C126 44 114 64 101 114 Z"
          fill={`url(#${petalRightId})`}
          stroke="rgba(234, 213, 168, 0.3)"
          strokeWidth="0.9"
        />

        {/* Luminous front center velvet petal */}
        <path
          d="M100 116 C75 108 69 72 86 38 C91 28 96 22 100 19 C104 22 109 28 114 38 C131 72 125 108 100 116 Z"
          fill={`url(#${petalCenterId})`}
          stroke="rgba(255, 244, 236, 0.42)"
          strokeWidth="0.9"
        />

        {/* Subtle botanical central vein */}
        <path
          d="M100 111 C99.5 84 99.5 54 100 26"
          stroke="rgba(255, 248, 244, 0.32)"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Gentle champagne rim gleam */}
        <path
          d="M84 44 C90 30 96 22 100 19 C104 22 110 30 116 44"
          stroke="rgba(234, 213, 168, 0.45)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );

  if (ambient) {
    return (
      <div
        className={`${styles.ambientWrap} ${className ?? ''}`}
        style={{ width: size, height }}
        aria-hidden="true"
      >
        {svg}
      </div>
    );
  }

  return (
    <motion.div
      className={`${styles.wrap} ${className ?? ''}`}
      style={{ width: size, height }}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: 5 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.95, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
      aria-hidden="true"
    >
      <div className={styles.halo} />
      {svg}
    </motion.div>
  );
}
