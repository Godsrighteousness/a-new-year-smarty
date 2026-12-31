import styles from './NightSky.module.css';

interface StarPoint {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  tint: 'ivory' | 'gold' | 'blush';
}

/* Deterministic starfield coordinates so renders are pure and flicker-free. */
const NIGHT_STARS: readonly StarPoint[] = [
  { id: 's1', x: 7, y: 12, size: 2, opacity: 0.65, duration: 5.2, delay: 0.2, tint: 'ivory' },
  { id: 's2', x: 14, y: 27, size: 1.5, opacity: 0.42, duration: 6.4, delay: 1.1, tint: 'gold' },
  { id: 's3', x: 21, y: 9, size: 2.2, opacity: 0.72, duration: 4.8, delay: 2.0, tint: 'ivory' },
  { id: 's4', x: 28, y: 41, size: 1.4, opacity: 0.36, duration: 7.2, delay: 0.6, tint: 'blush' },
  { id: 's5', x: 35, y: 18, size: 1.6, opacity: 0.5, duration: 5.9, delay: 2.7, tint: 'ivory' },
  { id: 's6', x: 43, y: 8, size: 1.8, opacity: 0.58, duration: 6.1, delay: 1.4, tint: 'gold' },
  { id: 's7', x: 54, y: 14, size: 1.5, opacity: 0.4, duration: 7.6, delay: 0.9, tint: 'ivory' },
  { id: 's8', x: 63, y: 22, size: 2.1, opacity: 0.64, duration: 5.4, delay: 1.8, tint: 'gold' },
  { id: 's9', x: 71, y: 10, size: 1.6, opacity: 0.48, duration: 6.7, delay: 0.4, tint: 'ivory' },
  { id: 's10', x: 79, y: 31, size: 2, opacity: 0.56, duration: 5.0, delay: 2.3, tint: 'blush' },
  { id: 's11', x: 88, y: 16, size: 2.2, opacity: 0.7, duration: 6.2, delay: 1.2, tint: 'ivory' },
  { id: 's12', x: 93, y: 42, size: 1.5, opacity: 0.44, duration: 7.0, delay: 2.9, tint: 'gold' },
  { id: 's13', x: 10, y: 54, size: 1.6, opacity: 0.38, duration: 6.8, delay: 1.5, tint: 'ivory' },
  { id: 's14', x: 18, y: 74, size: 1.8, opacity: 0.48, duration: 5.6, delay: 0.7, tint: 'gold' },
  { id: 's15', x: 26, y: 63, size: 1.4, opacity: 0.32, duration: 7.5, delay: 2.2, tint: 'ivory' },
  { id: 's16', x: 37, y: 82, size: 1.6, opacity: 0.42, duration: 6.3, delay: 1.0, tint: 'blush' },
  { id: 's17', x: 48, y: 90, size: 1.5, opacity: 0.36, duration: 7.1, delay: 2.5, tint: 'ivory' },
  { id: 's18', x: 59, y: 76, size: 1.8, opacity: 0.46, duration: 5.8, delay: 0.3, tint: 'gold' },
  { id: 's19', x: 69, y: 60, size: 1.4, opacity: 0.34, duration: 6.9, delay: 1.9, tint: 'ivory' },
  { id: 's20', x: 77, y: 84, size: 2.1, opacity: 0.52, duration: 5.3, delay: 0.8, tint: 'ivory' },
  { id: 's21', x: 85, y: 67, size: 1.6, opacity: 0.44, duration: 6.5, delay: 2.4, tint: 'blush' },
  { id: 's22', x: 92, y: 80, size: 1.8, opacity: 0.4, duration: 7.3, delay: 1.3, tint: 'gold' },
  { id: 's23', x: 5, y: 36, size: 1.4, opacity: 0.38, duration: 6.0, delay: 2.1, tint: 'ivory' },
  { id: 's24', x: 46, y: 31, size: 1.3, opacity: 0.3, duration: 7.8, delay: 1.6, tint: 'gold' },
  { id: 's25', x: 66, y: 44, size: 1.4, opacity: 0.34, duration: 6.6, delay: 0.5, tint: 'ivory' },
  { id: 's26', x: 82, y: 49, size: 1.3, opacity: 0.32, duration: 7.4, delay: 1.7, tint: 'ivory' },
  { id: 's27', x: 31, y: 26, size: 1.2, opacity: 0.28, duration: 6.2, delay: 2.8, tint: 'ivory' },
  { id: 's28', x: 57, y: 5, size: 1.6, opacity: 0.52, duration: 5.7, delay: 0.1, tint: 'ivory' },
  { id: 's29', x: 11, y: 88, size: 1.5, opacity: 0.4, duration: 6.9, delay: 1.4, tint: 'gold' },
  { id: 's30', x: 96, y: 21, size: 1.5, opacity: 0.46, duration: 5.5, delay: 2.6, tint: 'ivory' },
];

const TINT_CLASS = {
  ivory: styles.starIvory,
  gold: styles.starGold,
  blush: styles.starBlush,
} as const;

export function NightSky() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <div className={styles.atmosphere} />
      <div className={styles.horizonGlow} />
      <svg className={styles.arcs} viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
        <circle cx="600" cy="310" r="240" className={styles.arcLine} />
        <circle cx="600" cy="310" r="390" className={styles.arcLineSoft} />
        <circle cx="600" cy="310" r="560" className={styles.arcLineFaint} />
      </svg>
      <div className={styles.starfield}>
        {NIGHT_STARS.map((star) => (
          <span
            key={star.id}
            className={`${styles.star} ${TINT_CLASS[star.tint]}`}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
