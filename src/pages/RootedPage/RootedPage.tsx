import { useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { CheckIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import { GOSPEL_FOUNDATIONS, THIRTY_DAYS_DEVOTIONAL } from '../../data/rootedData';
import styles from './RootedPage.module.css';

export function RootedPage() {
  const { state, toggleDevotionalDay, saveDevotionalNote } = useAppData();
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const activeDay =
    THIRTY_DAYS_DEVOTIONAL.find((d) => d.day === selectedDay) ?? THIRTY_DAYS_DEVOTIONAL[0]!;
  const completedCount = state.completedDevotionalDays.length;
  const pct = Math.round((completedCount / THIRTY_DAYS_DEVOTIONAL.length) * 100);
  const isDone = state.completedDevotionalDays.includes(activeDay.day);

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="gold" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Truth Sets Us Free"
          title="Rooted in Christ"
          description="Grace, identity, righteousness in Christ, and the finished work of Jesus — alongside the 30 Days With God reading companion."
          accent="gold"
        />

        {/* Gospel foundations */}
        <section className={styles.foundations} aria-label="Gospel foundations">
          {GOSPEL_FOUNDATIONS.map((item) => (
            <article key={item.id} className={styles.foundationCard}>
              <p className={styles.ref}>{item.scriptureRef}</p>
              <h2 className={styles.fTitle}>{item.title}</h2>
              <p className={styles.fSummary}>{item.summary}</p>
              <p className={styles.fText}>{item.reflection}</p>
            </article>
          ))}
        </section>

        {/* 30 Days With God */}
        <section className={styles.thirtySection} aria-labelledby="thirty-days-heading">
          <div className={styles.thirtyHead}>
            <div>
              <p className={styles.eyebrow}>Thirty Days With God</p>
              <h2 id="thirty-days-heading" className={styles.thirtyTitle}>
                Walk gently, one day at a time
              </h2>
            </div>
            <p className={styles.progressLabel}>
              {completedCount} / 30 completed ({pct}%)
            </p>
          </div>

          <div className={styles.progressTrack} aria-hidden="true">
            <div className={styles.progressFill} style={{ width: `${pct}%` }} />
          </div>

          <div className={styles.thirtyLayout}>
            <div className={styles.dayGrid} role="list" aria-label="30 devotional days">
              {THIRTY_DAYS_DEVOTIONAL.map((d) => {
                const checked = state.completedDevotionalDays.includes(d.day);
                const selected = d.day === selectedDay;
                return (
                  <button
                    key={d.day}
                    type="button"
                    className={`${styles.dayTile} ${checked ? styles.dayChecked : ''} ${selected ? styles.daySelected : ''}`}
                    onClick={() => setSelectedDay(d.day)}
                    aria-pressed={selected}
                    aria-label={`Day ${d.day}: ${d.title}${checked ? ' (completed)' : ''}`}
                  >
                    <span>{d.day}</span>
                    {checked ? <CheckIcon size={10} /> : null}
                  </button>
                );
              })}
            </div>

            <article className={`${styles.dayCard} paper-surface`}>
              <div className={styles.dayCardInner}>
                <div className={styles.dayCardTop}>
                  <span className={styles.dayBadge}>
                    Day {activeDay.day} · {activeDay.theme}
                  </span>
                  <button
                    type="button"
                    className={`${styles.completeBtn} ${isDone ? styles.completeBtnActive : ''}`}
                    onClick={() => toggleDevotionalDay(activeDay.day)}
                  >
                    <CheckIcon size={14} />
                    {isDone ? 'Completed' : 'Mark Read'}
                  </button>
                </div>

                <h3 className={styles.dayTitle}>{activeDay.title}</h3>
                <p className={styles.dayRef}>
                  {activeDay.scriptureReference} · Read in your preferred translation
                </p>
                <p className={styles.dayReflection}>{activeDay.reflection}</p>

                <label htmlFor={`dev-note-${activeDay.day}`} className={styles.noteLabel}>
                  Your personal reflection for Day {activeDay.day}
                </label>
                <textarea
                  id={`dev-note-${activeDay.day}`}
                  rows={4}
                  value={state.devotionalNotes[activeDay.day] ?? ''}
                  onChange={(e) => saveDevotionalNote(activeDay.day, e.target.value)}
                  placeholder="Write what stood out to you while reading…"
                  className={styles.noteInput}
                />
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
