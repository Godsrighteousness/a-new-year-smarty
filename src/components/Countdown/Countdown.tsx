import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WELCOME_CONTENT } from '../../data/welcomeContent';
import { useCountdown } from '../../hooks/useCountdown';
import { formatKolkataTimestamp, padUnit } from '../../utils/countdown';
import { SunflowerGlyph } from '../SunflowerGlyph/SunflowerGlyph';
import styles from './Countdown.module.css';

interface CountdownProps {
  targetIso: string;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Countdown({ targetIso }: CountdownProps) {
  const snapshot = useCountdown(targetIso);
  const prefersReducedMotion = useReducedMotion();
  const formattedTarget = formatKolkataTimestamp(targetIso);

  const units = [
    { label: 'Days', value: padUnit(snapshot.days) },
    { label: 'Hours', value: padUnit(snapshot.hours) },
    { label: 'Minutes', value: padUnit(snapshot.minutes) },
    { label: 'Seconds', value: padUnit(snapshot.seconds) },
  ];

  return (
    <section className={styles.wrapper} aria-label="New Year countdown">
      <AnimatePresence mode="wait">
        {snapshot.isComplete ? (
          <motion.div
            key="celebration"
            className={styles.celebration}
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            <div className={styles.celebrationHeader}>
              <SunflowerGlyph size={24} className={styles.celebrationBloom} />
              <span className={styles.eyebrow}>{WELCOME_CONTENT.countdown.completedEyebrow}</span>
              <SunflowerGlyph size={24} className={styles.celebrationBloom} />
            </div>
            <h2 className={styles.celebrationTitle}>{WELCOME_CONTENT.countdown.completedTitle}</h2>
            <p className={styles.celebrationText}>{WELCOME_CONTENT.countdown.completedMessage}</p>
          </motion.div>
        ) : (
          <motion.div
            key="timer"
            className={styles.panel}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <p className={styles.eyebrow}>{WELCOME_CONTENT.countdown.eyebrow}</p>

            <div
              className={styles.grid}
              role="timer"
              aria-label={`${snapshot.days} days, ${snapshot.hours} hours, ${snapshot.minutes} minutes, and ${snapshot.seconds} seconds until January 1, 2027 at midnight Asia/Kolkata`}
            >
              {units.map((unit, index) => (
                <div key={unit.label} className={styles.unitGroup}>
                  <div className={styles.unit}>
                    <span className={styles.value} aria-hidden="true">
                      {unit.value}
                    </span>
                    <span className={styles.label} aria-hidden="true">
                      {unit.label}
                    </span>
                  </div>
                  {index < units.length - 1 ? (
                    <span className={styles.separator} aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <p className={styles.targetMeta}>
              {formattedTarget} &nbsp;·&nbsp; {WELCOME_CONTENT.countdown.zoneLabel}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
