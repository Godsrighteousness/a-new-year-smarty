import type { AtmosphereMood } from '../../types/sanctuary';
import styles from './AtmosphereBackdrop.module.css';

interface AtmosphereBackdropProps {
  mood: AtmosphereMood;
}

const MOOD_CLASS: Record<AtmosphereMood, string> = {
  midnight: styles.midnight,
  rose: styles.rose,
  ivory: styles.ivory,
  gold: styles.gold,
  navy: styles.navy,
  lavender: styles.lavender,
  forest: styles.forest,
};

/**
 * Gives every page a distinct yet coherent cinematic lighting atmosphere
 * while keeping GPU-composited radial gradients completely static.
 */
export function AtmosphereBackdrop({ mood }: AtmosphereBackdropProps) {
  return <div className={`${styles.backdrop} ${MOOD_CLASS[mood]}`} aria-hidden="true" />;
}
