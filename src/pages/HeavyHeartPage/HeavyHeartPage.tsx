import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { useAppData } from '../../context/AppDataContext';
import { HEAVY_HEART_TOPICS } from '../../data/heavyHeartData';
import styles from './HeavyHeartPage.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function HeavyHeartPage() {
  const { state } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(HEAVY_HEART_TOPICS[0]!.id);

  const selected =
    HEAVY_HEART_TOPICS.find((topic) => topic.id === activeId) ?? HEAVY_HEART_TOPICS[0]!;

  const translationLabel =
    state.settings.preferredTranslation !== 'Not yet selected'
      ? `Translation: ${state.settings.preferredTranslation}`
      : selected.scriptureTranslationNote;

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="forest" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="A Refuge for Hard Days"
          title="Whenever Your Heart Feels Heavy"
          description="You do not have to carry every burden alone or pretend every day feels easy. Choose whichever moment speaks honestly to where you are right now."
          accent="gold"
        />

        <div className={styles.layout}>
          {/* Topic selector */}
          <aside className={`${styles.topicShelf} liquid-glass`} aria-label="Refuge topics">
            <ul className={styles.topicList}>
              {HEAVY_HEART_TOPICS.map((topic) => {
                const isActive = topic.id === selected.id;
                return (
                  <li key={topic.id}>
                    <button
                      type="button"
                      className={`${styles.topicBtn} ${isActive ? styles.topicActive : ''}`}
                      onClick={() => {
                        setActiveId(topic.id);
                        document.getElementById('heavy-heart-reader')?.scrollIntoView({
                          behavior: prefersReducedMotion ? 'auto' : 'smooth',
                          block: 'start',
                        });
                      }}
                      aria-pressed={isActive}
                    >
                      <span className={styles.topicTitle}>{topic.title}</span>
                      <span className={styles.topicRef}>{topic.scriptureReference}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Warm ivory sanctuary reading surface */}
          <section id="heavy-heart-reader" className={styles.reader} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.article
                key={selected.id}
                className={`${styles.paper} paper-surface`}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
              >
                <div className={styles.paperInner}>
                  <div className={styles.topRow}>
                    <span className={styles.pill}>{selected.category}</span>
                    <SunflowerGlyph size={22} />
                  </div>

                  <h2 className={styles.heading}>{selected.title}</h2>

                  <div className={styles.scriptureBox}>
                    <p className={styles.scriptureRef}>{selected.scriptureReference}</p>
                    <p className={styles.translationNote}>{translationLabel}</p>
                    <p className={styles.contextText}>{selected.scriptureContext}</p>
                  </div>

                  <div className={styles.section}>
                    <h3 className={styles.sectionLabel}>A Quiet Devotional Reflection</h3>
                    <p className={styles.prose}>{selected.reflection}</p>
                  </div>

                  <div className={styles.prayerBox}>
                    <h3 className={styles.sectionLabel}>A Prayer for Right Now</h3>
                    <p className={styles.prayerText}>{selected.prayer}</p>
                  </div>

                  <div className={styles.stepBox}>
                    <h3 className={styles.sectionLabel}>A Gentle Next Step</h3>
                    <p className={styles.prose}>{selected.gentleNextStep}</p>
                  </div>

                  <div className={styles.personalNoteBox}>
                    <h3 className={styles.personalLabel}>A personal note for you</h3>
                    <p className={styles.personalText}>{selected.personalNote}</p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </section>
        </div>
      </div>
    </main>
  );
}
