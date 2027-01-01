import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { HeartIcon, ShuffleIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { PersonalReflectionPanel } from '../../components/PersonalReflectionPanel/PersonalReflectionPanel';
import { useAppData } from '../../context/AppDataContext';
import { PRAYER_CATEGORIES, PRAYER_JAR_ENTRIES } from '../../data/prayerJarData';
import type { PrayerCategory, PrayerEntry } from '../../types/sanctuary';
import { createId, getTodayIso } from '../../utils/storage';
import styles from './PrayerJarPage.module.css';

type FilterValue = 'All' | 'Favorites' | PrayerCategory;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function PrayerJarPage() {
  const { state, toggleFavoritePrayer, recordDrawnPrayer, saveJournalEntry } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterValue>('All');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const drawnPrayer = useMemo<PrayerEntry>(() => {
    const match = PRAYER_JAR_ENTRIES.find((p) => p.id === state.lastDrawnPrayerId);
    return match ?? PRAYER_JAR_ENTRIES[0]!;
  }, [state.lastDrawnPrayerId]);

  const filtered = useMemo(() => {
    if (filter === 'All') {
      return PRAYER_JAR_ENTRIES;
    }
    if (filter === 'Favorites') {
      return PRAYER_JAR_ENTRIES.filter((p) => state.favoritePrayerIds.includes(p.id));
    }
    return PRAYER_JAR_ENTRIES.filter((p) => p.category === filter);
  }, [filter, state.favoritePrayerIds]);

  const drawRandomPrayer = () => {
    const pool = filtered.length > 0 ? filtered : PRAYER_JAR_ENTRIES;
    const candidates = pool.length > 1 ? pool.filter((p) => p.id !== drawnPrayer.id) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0]!;
    recordDrawnPrayer(chosen.id);
    setSavedNotice(null);
  };

  const handleSaveToJournal = (prayer: PrayerEntry) => {
    saveJournalEntry({
      id: createId('jr'),
      kind: 'prayer',
      title: `Prayer #${prayer.number}: ${prayer.title}`,
      content: `${prayer.text}${prayer.scriptureRef ? `\n\nScripture reference: ${prayer.scriptureRef}` : ''}`,
      dateIso: getTodayIso(),
      tags: [prayer.category, 'Prayer Jar'],
      mood: 'Peaceful',
      isPrivateVeil: state.settings.journalVeilDefault,
    });
    setSavedNotice(`Saved “${prayer.title}” to your Prayer Journal.`);
    window.setTimeout(() => setSavedNotice(null), 3200);
  };

  const isFav = state.favoritePrayerIds.includes(drawnPrayer.id);

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="gold" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="60 Original Prayers"
          title="The Prayer Jar"
          description="Draw a prayer at random or browse quietly by season. Every prayer here is an original Christ-centred prayer anchored in grace — never magical formulas."
          accent="gold"
          action={
            <button type="button" className={styles.drawBtn} onClick={drawRandomPrayer}>
              <ShuffleIcon size={16} />
              Draw a Prayer
            </button>
          }
        />

        {/* Featured drawn prayer */}
        <section className={styles.jarShowcase} aria-label="Featured drawn prayer">
          <div className={styles.jarVisual} aria-hidden="true">
            <div className={styles.jarLid} />
            <div className={styles.jarBody}>
              <span className={styles.jarCount}>{PRAYER_JAR_ENTRIES.length}</span>
              <span className={styles.jarLabel}>prayers</span>
              <div className={styles.jarSlips}>
                <span className={styles.slip} />
                <span className={styles.slip} />
                <span className={styles.slip} />
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={drawnPrayer.id}
              className={`${styles.drawnCard} paper-surface`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
            >
              <div className={styles.drawnInner}>
                <div className={styles.drawnMeta}>
                  <span className={styles.badge}>
                    #{drawnPrayer.number} · {drawnPrayer.category}
                  </span>
                  <button
                    type="button"
                    className={`${styles.favBtn} ${isFav ? styles.favActive : ''}`}
                    onClick={() => toggleFavoritePrayer(drawnPrayer.id)}
                    aria-label={isFav ? 'Remove prayer from favorites' : 'Save prayer to favorites'}
                    aria-pressed={isFav}
                  >
                    <HeartIcon size={17} filled={isFav} />
                  </button>
                </div>

                <h2 className={styles.drawnTitle}>{drawnPrayer.title}</h2>
                <p className={styles.drawnText}>{drawnPrayer.text}</p>
                {drawnPrayer.scriptureRef ? (
                  <p className={styles.scriptureRef}>
                    Scripture reference: {drawnPrayer.scriptureRef}
                  </p>
                ) : null}

                <div className={styles.drawnActions}>
                  <button
                    type="button"
                    className={styles.saveJournalBtn}
                    onClick={() => handleSaveToJournal(drawnPrayer)}
                  >
                    Save to Prayer Journal
                  </button>
                  {savedNotice ? (
                    <span className={styles.savedNote} role="status" aria-live="polite">
                      {savedNotice}
                    </span>
                  ) : null}
                </div>

                <PersonalReflectionPanel
                  parentId={`prayer:${drawnPrayer.id}`}
                  parentType="prayer"
                  parentTitle={drawnPrayer.title}
                  heading="Personal Reflection on This Prayer"
                  tone="paper"
                />
              </div>
            </motion.article>
          </AnimatePresence>
        </section>

        {/* Category filters */}
        <div className={styles.filters} role="tablist" aria-label="Filter prayers by category">
          {(['All', 'Favorites', ...PRAYER_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`${styles.filterPill} ${filter === cat ? styles.filterActive : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
              {cat === 'Favorites' ? ` (${state.favoritePrayerIds.length})` : ''}
            </button>
          ))}
        </div>

        {/* All matching prayers */}
        {filtered.length === 0 ? (
          <p className={styles.empty}>
            No favorite prayers saved yet. Tap the heart icon on any prayer to keep it close here.
          </p>
        ) : (
          <ul className={styles.grid}>
            {filtered.map((prayer) => {
              const fav = state.favoritePrayerIds.includes(prayer.id);
              return (
                <li key={prayer.id} className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardMeta}>
                      #{String(prayer.number).padStart(2, '0')} · {prayer.category}
                    </span>
                    <button
                      type="button"
                      className={`${styles.cardFav} ${fav ? styles.cardFavActive : ''}`}
                      onClick={() => toggleFavoritePrayer(prayer.id)}
                      aria-label={fav ? `Unfavorite ${prayer.title}` : `Favorite ${prayer.title}`}
                      aria-pressed={fav}
                    >
                      <HeartIcon size={15} filled={fav} />
                    </button>
                  </div>
                  <h3 className={styles.cardTitle}>{prayer.title}</h3>
                  <p className={styles.cardText}>{prayer.text}</p>
                  <button
                    type="button"
                    className={styles.selectLink}
                    onClick={() => {
                      recordDrawnPrayer(prayer.id);
                      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                    }}
                  >
                    Open on paper
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
