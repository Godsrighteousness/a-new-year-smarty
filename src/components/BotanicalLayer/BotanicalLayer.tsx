import styles from './BotanicalLayer.module.css';

interface PetalSpec {
  id: string;
  left: string;
  duration: string;
  delay: string;
  size: number;
  opacity: number;
  variant: 'gold' | 'rose' | 'sage';
}

const PETALS: readonly PetalSpec[] = [
  { id: 'pt-1', left: '12%', duration: '28s', delay: '-5s', size: 10, opacity: 0.28, variant: 'gold' },
  { id: 'pt-2', left: '28%', duration: '34s', delay: '-16s', size: 8, opacity: 0.2, variant: 'sage' },
  { id: 'pt-3', left: '47%', duration: '30s', delay: '-10s', size: 9, opacity: 0.19, variant: 'rose' },
  { id: 'pt-4', left: '66%', duration: '36s', delay: '-21s', size: 11, opacity: 0.24, variant: 'gold' },
  { id: 'pt-5', left: '83%', duration: '29s', delay: '-8s', size: 8, opacity: 0.22, variant: 'sage' },
  { id: 'pt-6', left: '94%', duration: '32s', delay: '-24s', size: 9, opacity: 0.2, variant: 'gold' },
];

/**
 * Restrained emerald botanical atmosphere across every route:
 * subtle ambient glows and gentle drifting flower petals.
 * (The single signature sunflower lives exclusively on the homepage.)
 */
export function BotanicalLayer({ enabled }: { enabled: boolean }) {
  if (!enabled) {
    return null;
  }

  return (
    <div className={styles.layer} aria-hidden="true">
      <div className={styles.ambientGlowEmerald} />
      <div className={styles.ambientGlowChampagne} />

      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className={`${styles.petal} ${
            petal.variant === 'rose'
              ? styles.petalRose
              : petal.variant === 'sage'
                ? styles.petalSage
                : styles.petalGold
          }`}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.7)}px`,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
            opacity: petal.opacity,
          }}
        />
      ))}
    </div>
  );
}
