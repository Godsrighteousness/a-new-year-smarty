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
      {/* Travelling golden star: glides from upper sky into the center focal point */}
      <motion.div
        className={styles.traveller}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, x: '22vw', y: '-18vh', scale: 0.68, rotate: -18 }
        }
        animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.35, ease: ARRIVAL_EASE }
            : { duration: 1.25, ease: ARRIVAL_EASE }
        }
      >
        <div
          className={`${styles.ambientHalo} ${isOpen ? styles.ambientHaloOpen : ''}`}
          aria-hidden="true"
        />

        {/* One-shot confirmation pulse when clicked */}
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
          delay: prefersReducedMotion ? 0.1 : 0.72,
          ease: ARRIVAL_EASE,
        }}
      >
        {isOpen ? 'Reading Colossians 2:6–7 reflection' : promptText}
      </motion.p>
    </div>
  );
}
