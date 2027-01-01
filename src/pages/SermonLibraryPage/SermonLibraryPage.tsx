import { useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { RouteIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { PersonalReflectionPanel } from '../../components/PersonalReflectionPanel/PersonalReflectionPanel';
import { useAppData } from '../../context/AppDataContext';
import type { VideoType } from '../../types/sanctuary';
import { buildYouTubeEmbedUrl } from '../../utils/youtube';
import styles from './SermonLibraryPage.module.css';

const VIDEO_TYPE_LABELS: Record<VideoType, string> = {
  'full-sermon': 'Full Sermon',
  short: 'YouTube Short',
  'timestamped-clip': 'Timestamped Clip',
  'weekly-recap': 'Weekly Recap',
};

export function SermonLibraryPage() {
  const { state } = useAppData();
  const [typeFilter, setTypeFilter] = useState<'all' | VideoType>('all');
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const publishedSermons = state.sermons.filter((s) => s.status !== 'archived');
  const filtered =
    typeFilter === 'all'
      ? publishedSermons
      : publishedSermons.filter((s) => s.videoType === typeFilter);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="navy" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Apostle Ankit Sajwan Sermon Library"
          title="Word & Study Notes"
          description="A quiet reader-facing library prepared for full YouTube sermons, Shorts, timestamped clips, weekly recaps, verified quotes, NKJV Bible references, and personal reflections."
          accent="gold"
        />

        <div className={styles.filters} role="tablist" aria-label="Filter sermons by type">
          {(['all', 'full-sermon', 'short', 'timestamped-clip', 'weekly-recap'] as const).map(
            (key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={typeFilter === key}
                className={`${styles.filterPill} ${typeFilter === key ? styles.filterActive : ''}`}
                onClick={() => setTypeFilter(key)}
              >
                {key === 'all' ? 'All Records' : VIDEO_TYPE_LABELS[key]}
              </button>
            ),
          )}
        </div>

        {filtered.length === 0 ? (
          <section className={`${styles.emptyState} liquid-glass`} aria-live="polite">
            <span className={styles.emptyIcon} aria-hidden="true">
              <RouteIcon routeId="sermons" size={26} />
            </span>
            <p className={styles.emptyEyebrow}>Quietly prepared</p>
            <h2 className={styles.emptyTitle}>
              {publishedSermons.length === 0
                ? 'New sermons will appear here soon'
                : 'No recordings match this category yet'}
            </h2>
            <p className={styles.emptyBody}>
              {publishedSermons.length === 0
                ? 'Full sermons, YouTube Shorts, timestamped segments, weekly recaps, NKJV Bible references, and verified quotations will be published through the Creator Admin Panel in a future phase.'
                : 'Switch back to All Records or check again once more curated segments are published.'}
            </p>
            <div className={styles.emptyMeta}>
              <span>Direct quotes are never fabricated</span>
              <span aria-hidden="true">·</span>
              <span>Creator publishing will use secure server-side auth later</span>
            </div>
          </section>
        ) : (
          <ul className={styles.list}>
            {filtered.map((record) => {
              const embedUrl = buildYouTubeEmbedUrl(record.url, record.startTime, record.endTime);
              const revealed = revealedIds.includes(record.id);

              return (
                <li key={record.id} className={styles.card}>
                  <div className={styles.cardHead}>
                    <div>
                      <p className={styles.badge}>
                        {VIDEO_TYPE_LABELS[record.videoType]} · {record.speaker}
                        {record.dateLabel ? ` · ${record.dateLabel}` : ''}
                        {record.startTime ? ` · ${record.startTime}` : ''}
                        {record.endTime ? `–${record.endTime}` : ''}
                      </p>
                      <h2 className={styles.cardTitle}>{record.title}</h2>
                    </div>
                  </div>

                  {embedUrl ? (
                    <div className={styles.videoWrap}>
                      <iframe
                        src={embedUrl}
                        title={record.title}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className={styles.iframe}
                      />
                    </div>
                  ) : null}

                  {record.bibleReferences.length > 0 ? (
                    <div className={styles.refsRow}>
                      {record.bibleReferences.map((ref) => (
                        <span key={ref} className={styles.refChip}>
                          {ref} (NKJV)
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {record.verifiedQuotes.length > 0 ? (
                    <div className={styles.quoteBlock}>
                      <p className={styles.blockLabel}>Verified Direct Quotations</p>
                      {record.verifiedQuotes.map((q, i) => (
                        <blockquote key={i} className={styles.quote}>
                          “{q}”
                        </blockquote>
                      ))}
                    </div>
                  ) : null}

                  {record.hiddenTeachingStatement ? (
                    <div className={styles.hiddenWrap}>
                      <button
                        type="button"
                        className={styles.revealBtn}
                        onClick={() => toggleReveal(record.id)}
                        aria-expanded={revealed}
                      >
                        {revealed
                          ? 'Hide teaching statement'
                          : 'Reveal teaching statement'}
                      </button>
                      {revealed ? (
                        <p className={styles.hiddenText}>{record.hiddenTeachingStatement}</p>
                      ) : null}
                    </div>
                  ) : null}

                  {record.personalNotes ? (
                    <div className={styles.notesBlock}>
                      <p className={styles.blockLabel}>Original Study Notes</p>
                      <p className={styles.notesText}>{record.personalNotes}</p>
                    </div>
                  ) : null}

                  <PersonalReflectionPanel
                    parentId={`${record.videoType === 'timestamped-clip' ? 'sermon-clip' : 'sermon'}:${record.id}`}
                    parentType={
                      record.videoType === 'timestamped-clip' ? 'sermon-clip' : 'sermon'
                    }
                    parentTitle={record.title}
                    heading={
                      record.videoType === 'timestamped-clip'
                        ? 'Personal Reflection · Sermon Clip'
                        : 'Personal Reflection · Sermon'
                    }
                    tone="dark"
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
