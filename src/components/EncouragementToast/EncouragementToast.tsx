import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAppData } from '../../context/AppDataContext';
import { CloseIcon } from '../Icons/SanctuaryIcons';
import { SunflowerGlyph } from '../SunflowerGlyph/SunflowerGlyph';
import styles from './EncouragementToast.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function EncouragementToast() {
  const { activeEncouragement, dismissEncouragement } = useAppData();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={styles.viewport} aria-live="polite" aria-atomic="true">
      <AnimatePresence initial={false}>
        {activeEncouragement ? (
          <motion.aside
            key={activeEncouragement.toastId}
            className={`${styles.card} ${
              activeEncouragement.tone === 'milestone' || activeEncouragement.tone === 'anchors'
                ? styles.cardCelebrate
                : ''
            }`}
            role="status"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.97 }
            }
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            <span className={styles.icon} aria-hidden="true">
              <SunflowerGlyph size={22} />
            </span>
            <div className={styles.body}>
              <p className={styles.title}>{activeEncouragement.title}</p>
              <p className={styles.message}>{activeEncouragement.message}</p>
            </div>
            <button
              type="button"
              className={styles.dismissBtn}
              onClick={dismissEncouragement}
              aria-label="Dismiss encouragement message"
            >
              <CloseIcon size={14} />
            </button>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
