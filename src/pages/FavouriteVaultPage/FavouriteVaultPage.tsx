import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import { OPEN_WHEN_ENTRIES } from '../../data/openWhenData';
import { PRAYER_JAR_ENTRIES } from '../../data/prayerJarData';
import type { RouteId } from '../../types/sanctuary';
import styles from './FavouriteVaultPage.module.css';

interface FavouriteVaultPageProps {
  onNavigate: (routeId: RouteId) => void;
}

export function FavouriteVaultPage({ onNavigate }: FavouriteVaultPageProps) {
  const { state } = useAppData();

  const favLetters = state.letters.filter((l) => state.favoriteLetterIds.includes(l.id));
  const favPrayers = PRAYER_JAR_ENTRIES.filter((p) => state.favoritePrayerIds.includes(p.id));
  const favOpenWhen = OPEN_WHEN_ENTRIES.filter((o) => state.favoriteOpenWhenIds.includes(o.id));
  const favTracks = state.tracks.filter((t) => state.favoriteTrackIds.includes(t.id));

  const totalCount =
    favLetters.length + favPrayers.length + favOpenWhen.length + favTracks.length;

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="rose" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Saved Treasures"
          title="Favourite Vault"
          description="Every letter, prayer, Open When note, and song you tap the heart icon on gathers softly in one place here."
          accent="rose"
        />

        {totalCount === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Nothing tucked inside the vault yet.</p>
            <p className={styles.emptyText}>
              Tap the heart icon on any prayer, letter, Open When card, or worship track to keep it close here.
            </p>
          </div>
        ) : (
          <div className={styles.sections}>
            {favLetters.length > 0 ? (
              <section>
                <h2 className={styles.secTitle}>Favourite Letters</h2>
                <ul className={styles.grid}>
                  {favLetters.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.card}
                        onClick={() => onNavigate('letters')}
                      >
                        <span className={styles.tag}>{item.occasion}</span>
                        <span className={styles.title}>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {favPrayers.length > 0 ? (
              <section>
                <h2 className={styles.secTitle}>Favourite Prayers</h2>
                <ul className={styles.grid}>
                  {favPrayers.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.card}
                        onClick={() => onNavigate('prayer-jar')}
                      >
                        <span className={styles.tag}>{item.category}</span>
                        <span className={styles.title}>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {favOpenWhen.length > 0 ? (
              <section>
                <h2 className={styles.secTitle}>Favourite Open When Notes</h2>
                <ul className={styles.grid}>
                  {favOpenWhen.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.card}
                        onClick={() => onNavigate('open-when')}
                      >
                        <span className={styles.tag}>{item.moodTag}</span>
                        <span className={styles.title}>{item.prompt}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {favTracks.length > 0 ? (
              <section>
                <h2 className={styles.secTitle}>Favourite Worship & Prayers</h2>
                <ul className={styles.grid}>
                  {favTracks.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.card}
                        onClick={() => onNavigate('worship')}
                      >
                        <span className={styles.tag}>{item.artistOrLabel}</span>
                        <span className={styles.title}>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
}
