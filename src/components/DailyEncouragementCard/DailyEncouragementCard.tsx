import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  DAILY_ENCOURAGEMENTS,
  getDailyEncouragementIndex,
  pickDifferentEncouragementIndex,
} from '../../data/dailyEncouragements';
import { SunflowerGlyph } from '../SunflowerGlyph/SunflowerGlyph';
import styles from './DailyEncouragementCard.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Displays a single daily encouragement note without ever revealing
 * an index number, total collection count, or progress bar.
 */
export function DailyEncouragementCard() {
  const prefersReducedMotion = useReducedMotion();
  const [messageIndex, setMessageIndex] = useState<number>(() => getDailyEncouragementIndex());
  const [isSurpriseShown, setIsSurpriseShown] = useState(false);

  const message = DAILY_ENCOURAGEMENTS[messageIndex] ?? DAILY_ENCOURAGEMENTS[0]!;

  const handleRevealAnother = () => {
    setMessageIndex((current) => pickDifferentEncouragementIndex(current));
    setIsSurpriseShown(true);
  };

  return (
    <section className={styles.wrap} aria-label="A quiet note for today">
      <div className={`${styles.card} paper-surface`}>
        <div className={styles.inner}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>
              <SunflowerGlyph size={16} />
              {isSurpriseShown ? 'A little extra note' : 'For your heart today'}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              className={styles.message}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
            >
              “{message}”
            </motion.p>
          </AnimatePresence>

          <div className={styles.footer}>
            <span className={styles.noteHint}>Refreshes gently each new morning</span>
            <button
              type="button"
              className={styles.revealBtn}
              onClick={handleRevealAnother}
            >
              Surprise me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
