import { useState, type RefObject } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { StarGlyph } from '../StarGlyph/StarGlyph';
import styles from './HeroStar.module.css';

interface HeroStarProps {
  isOpen: boolean;
  onToggle: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
  controlsId: string;
  labelOpen: string;
  labelClosed: string;
  promptText: string;
}

const ARRIVAL_EASE = [0.23, 1, 0.32, 1] as const;

export function HeroStar({
  isOpen,
  onToggle,
  buttonRef,
  controlsId,
  labelOpen,
  labelClosed,
  promptText,
}: HeroStarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [pulseCount, setPulseCount] = useState(0);

  const handleClick = () => {
    setPulseCount((count) => count + 1);
    onToggle();
  };

  return (
    <div className={styles.stage}>
      <motion.div
        className={styles.traveller}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, x: '18vw', y: '-14vh', scale: 0.72, rotate: -14 }
        }
        animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.35, ease: ARRIVAL_EASE }
            : { duration: 1.15, ease: ARRIVAL_EASE }
        }
      >
        <div
          className={`${styles.ambientHalo} ${isOpen ? styles.ambientHaloOpen : ''}`}
          aria-hidden="true"
        />

        {/* Subtle golden spiral surrounding the star */}
        <svg
          className={styles.spiralRing}
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M90 90
               m0 -18
               a18 18 0 0 1 18 18
               a24 24 0 0 1 -24 24
               a31 31 0 0 1 -31 -31
               a39 39 0 0 1 39 -39
               a48 48 0 0 1 48 48
               a58 58 0 0 1 -58 58
               a69 69 0 0 1 -69 -69"
            stroke="url(#goldenSpiralGrad)"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <circle cx="90" cy="90" r="64" stroke="rgba(214, 188, 131, 0.16)" strokeWidth="0.7" />
          <defs>
            <linearGradient id="goldenSpiralGrad" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EAD5A8" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#D6BC83" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#9FB49C" stopOpacity="0.06" />
            </linearGradient>
          </defs>
        </svg>

        {pulseCount > 0 && !prefersReducedMotion ? (
          <motion.span
            key={pulseCount}
            className={styles.pulseRing}
            aria-hidden="true"
            initial={{ opacity: 0.72, scale: 0.85 }}
            animate={{ opacity: 0, scale: 2.05 }}
            transition={{ duration: 0.68, ease: ARRIVAL_EASE }}
          />
        ) : null}

        <button
          ref={buttonRef}
          type="button"
          className={`${styles.starButton} ${isOpen ? styles.starButtonOpen : ''}`}
          onClick={handleClick}
          aria-expanded={isOpen}
          aria-controls={controlsId}
          aria-label={isOpen ? labelOpen : labelClosed}
        >
          <span className={styles.starInner}>
            <StarGlyph size={68} className={styles.glyph} />
          </span>
        </button>
      </motion.div>

      <motion.p
        className={styles.prompt}
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          delay: prefersReducedMotion ? 0.1 : 0.68,
          ease: ARRIVAL_EASE,
        }}
      >
        {isOpen ? 'Reading Colossians 2:6–7 reflection' : promptText}
      </motion.p>
    </div>
  );
}
