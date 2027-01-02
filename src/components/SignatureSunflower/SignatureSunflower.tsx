import { useId, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './SignatureSunflower.module.css';

interface SeedPoint {
  cx: number;
  cy: number;
  r: number;
  fill: string;
}

const OUTER_PETALS = Array.from({ length: 18 }, (_, i) => i * 20);
const INNER_PETALS = Array.from({ length: 18 }, (_, i) => i * 20 + 10);

interface SignatureSunflowerProps {
  size?: number;
  ambient?: boolean;
  className?: string;
}

/**
 * Layered botanical sunflower honoring Sujal's favourite blossom.
 * Lightweight CSS/SVG composition with subtle depth and Fibonacci seed spiral
 * — no heavy WebGL / Three.js dependency required.
 */
export function SignatureSunflower({
  size = 196,
  ambient = false,
  className,
}: SignatureSunflowerProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const centerId = `sf-center-${uid}`;
  const petalBackId = `sf-petal-back-${uid}`;
  const petalFrontId = `sf-petal-front-${uid}`;
  const leafId = `sf-leaf-${uid}`;

  const seeds = useMemo<SeedPoint[]>(() => {
    const goldenAngle = 2.399963229728653; // ~137.508 deg in radians
    const count = 88;
    const pts: SeedPoint[] = [];
    for (let i = 1; i <= count; i += 1) {
      const rNorm = Math.sqrt(i / count);
      const radius = rNorm * 31;
      const theta = i * goldenAngle;
      pts.push({
        cx: 120 + radius * Math.cos(theta),
        cy: 120 + radius * Math.sin(theta),
        r: 1.55 + rNorm * 0.95,
        fill: i % 3 === 0 ? '#D6BC83' : i % 2 === 0 ? '#5C3C20' : '#3E2714',
      });
    }
    return pts;
  }, []);

  const svg = (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      className={ambient ? styles.ambientSvg : styles.svg}
      focusable="false"
    >
      <defs>
        <radialGradient id={centerId} cx="44%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#6B4726" />
          <stop offset="55%" stopColor="#3B2412" />
          <stop offset="100%" stopColor="#201309" />
        </radialGradient>
        <linearGradient id={petalBackId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D6BC83" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#C99732" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7C5318" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={petalFrontId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1D684" />
          <stop offset="48%" stopColor="#E5B84B" />
          <stop offset="100%" stopColor="#9C691F" />
        </linearGradient>
        <radialGradient id={leafId} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#436A5A" />
          <stop offset="100%" stopColor="#1E332B" />
        </radialGradient>
      </defs>

      {/* Emerald botanical leaves tucked gently beneath */}
      <g transform="translate(120 120)">
        <path
          d="M-12 62 C-58 76 -84 52 -92 22 C-58 24 -32 38 -12 62 Z"
          fill={`url(#${leafId})`}
          fillOpacity="0.86"
        />
        <path
          d="M16 62 C62 78 88 54 96 24 C62 26 36 40 16 62 Z"
          fill={`url(#${leafId})`}
          fillOpacity="0.82"
        />

        {/* Back petal layer */}
        <g className={styles.backPetals}>
          {OUTER_PETALS.map((angle) => (
            <path
              key={`back-${angle}`}
              d="M0 -34 C-12 -52 -13 -82 0 -98 C13 -82 12 -52 0 -34 Z"
              fill={`url(#${petalBackId})`}
              transform={`rotate(${angle})`}
            />
          ))}
        </g>

        {/* Front golden petal layer */}
        <g className={styles.frontPetals}>
          {INNER_PETALS.map((angle) => (
            <path
              key={`front-${angle}`}
              d="M0 -31 C-10 -48 -10 -76 0 -90 C10 -76 10 -48 0 -31 Z"
              fill={`url(#${petalFrontId})`}
              transform={`rotate(${angle})`}
            />
          ))}
        </g>

        {/* Soft velvet disc center */}
        <circle r="36" fill={`url(#${centerId})`} />
        <circle r="35.2" stroke="rgba(214, 188, 131, 0.32)" strokeWidth="1" />
      </g>

      {/* Phyllotaxis Fibonacci seed spiral */}
      <g>
        {seeds.map((pt, idx) => (
          <circle key={idx} cx={pt.cx} cy={pt.cy} r={pt.r} fill={pt.fill} fillOpacity="0.72" />
        ))}
      </g>
    </svg>
  );

  if (ambient) {
    return (
      <div
        className={`${styles.ambientWrap} ${className ?? ''}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {svg}
      </div>
    );
  }

  return (
    <motion.div
      className={`${styles.wrap} ${className ?? ''}`}
      style={{ width: size, height: size }}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
      aria-hidden="true"
    >
      <div className={styles.halo} />
      {svg}
    </motion.div>
  );
}
