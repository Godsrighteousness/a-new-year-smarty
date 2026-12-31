import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WELCOME_CONTENT } from '../../data/welcomeContent';
import styles from './ExploreDrawer.module.css';

interface ExploreDrawerProps {
  id: string;
  isOpen: boolean;
  onCollapse: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ExploreDrawer({ id, isOpen, onCollapse }: ExploreDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const { explorePanel } = WELCOME_CONTENT;

  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.section
          key="explore-panel"
          id={id}
          className={styles.section}
          aria-labelledby={`${id}-heading`}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.32, ease: EASE_OUT }}
        >
          <div className={styles.inner}>
            <p className={styles.eyebrow}>{explorePanel.eyebrow}</p>
            <h2 id={`${id}-heading`} className={styles.heading}>
              {explorePanel.heading}
            </h2>
            <p className={styles.intro}>{explorePanel.intro}</p>

            <ul className={styles.grid}>
              {explorePanel.upcomingHighlights.map((item) => (
                <li key={item.title} className={styles.card}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardText}>{item.description}</p>
                </li>
              ))}
            </ul>

            <p className={styles.note}>{explorePanel.note}</p>

            <button
              type="button"
              className={styles.returnButton}
              onClick={onCollapse}
            >
              {WELCOME_CONTENT.exploreCollapseCta}
            </button>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
}
