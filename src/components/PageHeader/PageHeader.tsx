import { motion, useReducedMotion } from 'motion/react';
import styles from './PageHeader.module.css';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: 'gold' | 'rose' | 'lavender';
  action?: React.ReactNode;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function PageHeader({
  eyebrow,
  title,
  description,
  accent = 'gold',
  action,
}: PageHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  const accentClass =
    accent === 'rose'
      ? styles.accentRose
      : accent === 'lavender'
        ? styles.accentLavender
        : styles.accentGold;

  return (
    <motion.header
      className={styles.header}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: EASE_OUT }}
    >
      <div className={styles.copy}>
        <p className={`${styles.eyebrow} ${accentClass}`}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </motion.header>
  );
}
