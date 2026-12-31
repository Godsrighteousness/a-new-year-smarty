import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WELCOME_CONTENT, type ScriptureSample } from '../../data/welcomeContent';
import { SunflowerGlyph } from '../SunflowerGlyph/SunflowerGlyph';
import styles from './ScriptureCard.module.css';

interface ScriptureCardProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  scripture: ScriptureSample;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ScriptureCard({ id, isOpen, onClose, scripture }: ScriptureCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [sunflowerRevealed, setSunflowerRevealed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.article
          key="scripture-card"
          id={id}
          className={styles.card}
          aria-labelledby={`${id}-title`}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.14, ease: EASE_OUT } }
              : { opacity: 0, y: 8, scale: 0.97, transition: { duration: 0.19, ease: EASE_OUT } }
          }
          transition={{ duration: 0.28, ease: EASE_OUT }}
        >
          <div className={styles.innerFrame}>
            <div className={styles.headerRow}>
              <span className={styles.samplePill}>
                {scripture.translationStatus}
              </span>
              <button
                type="button"
                className={styles.closeButton}
                onClick={onClose}
                aria-label="Close Scripture reflection card"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <h2 id={`${id}-title`} className={styles.reference}>
              {scripture.reference}
            </h2>

            <div className={styles.divider} aria-hidden="true" />

            {scripture.verbatimText ? (
              <blockquote className={styles.verbatim}>
                “{scripture.verbatimText}”
              </blockquote>
            ) : null}

            <div className={styles.reflectionBlock}>
              <p className={styles.reflectionLabel}>{scripture.reflectionLabel}</p>
              <p className={styles.reflectionText}>{scripture.originalReflection}</p>
            </div>

            <p className={styles.footnote}>{scripture.closingNote}</p>

            {/* Occasional hidden sunflower surprise tucked into the margin */}
            <div className={styles.surpriseRow}>
              <button
                type="button"
                className={`${styles.sunflowerTrigger} ${sunflowerRevealed ? styles.sunflowerTriggerOpen : ''}`}
                onClick={() => setSunflowerRevealed((prev) => !prev)}
                aria-expanded={sunflowerRevealed}
                aria-label={WELCOME_CONTENT.sunflowerSurprise.buttonLabel}
              >
                <motion.span
                  className={styles.sunflowerIconWrap}
                  animate={
                    sunflowerRevealed && !prefersReducedMotion
                      ? { rotate: 45, scale: 1.08 }
                      : { rotate: 0, scale: 1 }
                  }
                  transition={{ duration: 0.32, ease: EASE_OUT }}
                >
                  <SunflowerGlyph size={20} />
                </motion.span>
                <span className={styles.sunflowerHint}>
                  {sunflowerRevealed ? 'Hide little note' : 'A small sunflower'}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {sunflowerRevealed ? (
                  <motion.p
                    key="sunflower-note"
                    className={styles.sunflowerNote}
                    role="status"
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  >
                    {WELCOME_CONTENT.sunflowerSurprise.message}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </motion.article>
      ) : null}
    </AnimatePresence>
  );
}
