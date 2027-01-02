import { SignatureSunflower } from '../SignatureSunflower/SignatureSunflower';
import { SignatureTulip } from '../SignatureTulip/SignatureTulip';
import styles from './BotanicalLayer.module.css';

interface PetalSpec {
  id: string;
  left: string;
  duration: string;
  delay: string;
  size: number;
  opacity: number;
  variant: 'gold' | 'rose' | 'champagne-rose' | 'sage';
}

const PETALS: readonly PetalSpec[] = [
  { id: 'pt-1', left: '11%', duration: '29s', delay: '-5s', size: 10, opacity: 0.27, variant: 'gold' },
  { id: 'pt-2', left: '24%', duration: '35s', delay: '-16s', size: 8, opacity: 0.2, variant: 'sage' },
  { id: 'pt-3', left: '39%', duration: '31s', delay: '-11s', size: 9, opacity: 0.22, variant: 'rose' },
  { id: 'pt-4', left: '54%', duration: '37s', delay: '-22s', size: 11, opacity: 0.23, variant: 'gold' },
  { id: 'pt-5', left: '68%', duration: '30s', delay: '-8s', size: 9, opacity: 0.21, variant: 'champagne-rose' },
  { id: 'pt-6', left: '81%', duration: '33s', delay: '-19s', size: 8, opacity: 0.2, variant: 'sage' },
  { id: 'pt-7', left: '92%', duration: '28s', delay: '-3s', size: 10, opacity: 0.22, variant: 'rose' },
];

/**
 * Restrained emerald botanical atmosphere across every route:
 * - Soft ambient emerald & champagne glows
 * - A gentle, low-opacity swaying Sunflower (Sujal's favourite) on bottom-left
 * - Two graceful swaying Tulips (Smarty's favourite) curving along bottom-right
 * - Slow drifting petals mixing golden sunflower, sage, and rose/champagne tulip hues
 * Strictly pointer-events: none behind content and respects prefers-reduced-motion.
 */
export function BotanicalLayer({ enabled }: { enabled: boolean }) {
  if (!enabled) {
    return null;
  }

  return (
    <div className={styles.layer} aria-hidden="true">
      <div className={styles.ambientGlowEmerald} />
      <div className={styles.ambientGlowChampagne} />

      {/* Gentle low-opacity Sunflower anchored softly bottom-left */}
      <div className={styles.sunflowerAnchor}>
        <div className={styles.sunflowerStem} />
        <div className={styles.sunflowerSway}>
          <SignatureSunflower size={172} ambient />
        </div>
      </div>

      {/* Two graceful swaying Tulips curving along bottom-right */}
      <div className={styles.tulipCluster}>
        <div className={styles.tulipBack}>
          <SignatureTulip size={126} ambient tilt={-10} />
        </div>
        <div className={styles.tulipFront}>
          <SignatureTulip size={156} ambient tilt={8} />
        </div>
      </div>

      {/* Restrained drifting petals */}
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className={`${styles.petal} ${
            petal.variant === 'rose'
              ? styles.petalRose
              : petal.variant === 'champagne-rose'
                ? styles.petalChampagneRose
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
