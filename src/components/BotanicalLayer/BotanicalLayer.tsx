import styles from './BotanicalLayer.module.css';

interface PetalSpec {
  id: string;
  left: string;
  duration: string;
  delay: string;
  size: number;
  opacity: number;
}

const PETALS: readonly PetalSpec[] = [
  { id: 'pt-1', left: '7%', duration: '26s', delay: '-4s', size: 11, opacity: 0.32 },
  { id: 'pt-2', left: '22%', duration: '31s', delay: '-14s', size: 9, opacity: 0.25 },
  { id: 'pt-3', left: '41%', duration: '28s', delay: '-9s', size: 10, opacity: 0.22 },
  { id: 'pt-4', left: '63%', duration: '33s', delay: '-19s', size: 12, opacity: 0.26 },
  { id: 'pt-5', left: '80%', duration: '27s', delay: '-7s', size: 9, opacity: 0.28 },
  { id: 'pt-6', left: '93%', duration: '30s', delay: '-22s', size: 10, opacity: 0.24 },
];

const OUTER_ANGLES = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5] as const;

function AmbientSunflower({ className, size = 180 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(80 80)">
        {OUTER_ANGLES.map((angle, i) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-48"
            rx={i % 2 === 0 ? 11 : 9}
            ry={i % 2 === 0 ? 28 : 24}
            fill={i % 2 === 0 ? '#EBBF45' : '#D8B89A'}
            fillOpacity={i % 2 === 0 ? 0.55 : 0.42}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="24" fill="#3C2A1A" fillOpacity="0.82" />
        <circle r="17" fill="#593B21" fillOpacity="0.72" />
        <circle cx="-6" cy="-5" r="2" fill="#D8B89A" fillOpacity="0.45" />
        <circle cx="5" cy="-2" r="1.8" fill="#D8B89A" fillOpacity="0.38" />
        <circle cx="-1" cy="6" r="1.8" fill="#D8B89A" fillOpacity="0.4" />
      </g>
    </svg>
  );
}

/**
 * Shared restrained sunflower atmosphere across every route:
 * soft golden glow, two gently swaying corner blooms, and sparse drifting petals.
 */
export function BotanicalLayer({ enabled }: { enabled: boolean }) {
  if (!enabled) {
    return null;
  }

  return (
    <div className={styles.layer} aria-hidden="true">
      <div className={styles.ambientGlowTop} />
      <div className={styles.ambientGlowBottom} />

      <div className={styles.bloomTopRight}>
        <AmbientSunflower size={210} />
      </div>
      <div className={styles.bloomBottomLeft}>
        <AmbientSunflower size={175} />
      </div>

      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className={styles.petal}
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.65)}px`,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
            opacity: petal.opacity,
          }}
        />
      ))}
    </div>
  );
}
