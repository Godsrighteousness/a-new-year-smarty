import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { CloseIcon, HeartIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { useAppData } from '../../context/AppDataContext';
import { OPEN_WHEN_ENTRIES } from '../../data/openWhenData';
import type { OpenWhenEntry } from '../../types/sanctuary';
import styles from './OpenWhenPage.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function OpenWhenPage() {
  const { state, toggleFavoriteOpenWhen } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [activeMood, setActiveMood] = useState<string>('All');
  const [opened, setOpened] = useState<OpenWhenEntry | null>(null);

  useEffect(() => {
    if (!opened) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpened(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [opened]);

  const moods = ['All', ...new Set(OPEN_WHEN_ENTRIES.map((e) => e.moodTag))];
  const filtered =
    activeMood === 'All'
      ? OPEN_WHEN_ENTRIES
      : OPEN_WHEN_ENTRIES.filter((entry) => entry.moodTag === activeMood);

  const translationText =
    state.settings.preferredTranslation !== 'Not yet selected'
      ? `Reference only · Preferred translation: ${state.settings.preferredTranslation}`
      : 'Reference only · Translation pending';

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="ivory" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Emotional & Biblical Library"
          title="Open When…"
          description="Sealed envelopes of Gospel-centred encouragement for quiet, heavy, grateful, and sleepless moments. Scripture references default to NKJV without inventing verbatim verse wording."
          accent="rose"
        />

        <div className={styles.filters} role="tablist" aria-label="Filter Open When cards by mood">
          {moods.map((mood) => (
            <button
              key={mood}
              type="button"
              role="tab"
              aria-selected={activeMood === mood}
              className={`${styles.filterPill} ${activeMood === mood ? styles.filterActive : ''}`}
              onClick={() => setActiveMood(mood)}
            >
              {mood}
            </button>
          ))}
        </div>

        <ul className={styles.grid}>
          {filtered.map((entry, idx) => (
            <motion.li
              key={entry.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2), ease: EASE_OUT }}
            >
              <button
                type="button"
                className={styles.envelope}
                onClick={() => setOpened(entry)}
              >
                <span className={styles.waxSeal} aria-hidden="true">
                  <SunflowerGlyph size={16} />
                </span>
                <span className={styles.moodTag}>{entry.moodTag}</span>
                <span className={styles.prompt}>{entry.prompt}</span>
                <span className={styles.refHint}>{entry.scriptureReference}</span>
              </button>
            </motion.li>
          ))}
        </ul>

        <AnimatePresence>
          {opened ? (
            <motion.div
              key="open-when-modal"
              className={styles.overlay}
              role="dialog"
              aria-modal="true"
              aria-labelledby="ow-dialog-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpened(null)}
            >
              <motion.article
                className={`${styles.letterModal} paper-surface`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.modalInner}>
                  <div className={styles.modalTop}>
                    <span className={styles.modalPill}>{opened.moodTag}</span>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        type="button"
                        className={styles.closeBtn}
                        onClick={() => toggleFavoriteOpenWhen(opened.id)}
                        aria-label="Toggle favorite Open When letter"
                        aria-pressed={state.favoriteOpenWhenIds.includes(opened.id)}
                      >
                        <HeartIcon size={15} filled={state.favoriteOpenWhenIds.includes(opened.id)} />
                      </button>
                      <button
                        type="button"
                        className={styles.closeBtn}
                        onClick={() => setOpened(null)}
                        aria-label="Close Open When letter"
                      >
                        <CloseIcon size={16} />
                      </button>
                    </div>
                  </div>

                  <h2 id="ow-dialog-title" className={styles.modalTitle}>
                    {opened.prompt}
                  </h2>

                  <p className={styles.reflection} style={{ fontStyle: 'italic' }}>
                    {opened.personalOpening}
                  </p>

                  <div className={styles.scriptureRow}>
                    <p className={styles.scriptureRef}>{opened.scriptureReference}</p>
                    <p className={styles.translationNote}>{translationText}</p>
                    <p className={styles.contextLine}>{opened.scriptureContext}</p>
                  </div>

                  <p className={styles.sectionLabel}>For Your Heart</p>
                  <p className={styles.reflection}>{opened.originalReflection}</p>

                  <div className={styles.prayerBox}>
                    <p className={styles.sectionLabel}>A Short Prayer</p>
                    <p className={styles.prayerText}>{opened.shortPrayer}</p>
                  </div>

                  <div className={styles.stepRow}>
                    <p className={styles.sectionLabel}>What I Believe About You</p>
                    <p className={styles.stepText}>{opened.beliefReminder}</p>
                  </div>
                </div>
              </motion.article>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </main>
  );
}
