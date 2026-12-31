import { useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { EditIcon, PlusIcon, TrashIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import type { SermonRecord, VideoType } from '../../types/sanctuary';
import { createId, getTodayIso } from '../../utils/storage';
import { buildYouTubeEmbedUrl } from '../../utils/youtube';
import styles from './SermonLibraryPage.module.css';

const VIDEO_TYPE_LABELS: Record<VideoType, string> = {
  'full-sermon': 'Full Sermon',
  short: 'YouTube Short',
  'timestamped-clip': 'Timestamped Clip',
  'weekly-recap': 'Weekly Recap',
};

export function SermonLibraryPage() {
  const { state, saveSermon, deleteSermon } = useAppData();
  const [typeFilter, setTypeFilter] = useState<'all' | VideoType>('all');
  const [editing, setEditing] = useState<SermonRecord | null>(null);
  const [refsText, setRefsText] = useState('');
  const [quotesText, setQuotesText] = useState('');
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const filtered =
    typeFilter === 'all'
      ? state.sermons
      : state.sermons.filter((s) => s.videoType === typeFilter);

  const openEditor = (record: SermonRecord) => {
    setEditing(record);
    setRefsText(record.bibleReferences.join(', '));
    setQuotesText(record.verifiedQuotes.join('\n'));
  };

  const startNew = () => {
    openEditor({
      id: createId('sermon'),
      title: '',
      speaker: 'Apostle Ankit Sajwan',
      url: '',
      videoType: 'full-sermon',
      startTime: '',
      endTime: '',
      bibleReferences: [],
      verifiedQuotes: [],
      hiddenTeachingStatement: '',
      personalNotes: '',
      dateLabel: getTodayIso(),
      updatedAt: getTodayIso(),
    });
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing || !editing.title.trim()) {
      return;
    }
    saveSermon({
      id: editing.id,
      title: editing.title.trim(),
      speaker: editing.speaker.trim() || 'Apostle Ankit Sajwan',
      url: editing.url.trim(),
      videoType: editing.videoType,
      startTime: editing.startTime.trim(),
      endTime: editing.endTime.trim(),
      bibleReferences: refsText
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean),
      verifiedQuotes: quotesText
        .split('\n')
        .map((q) => q.trim())
        .filter(Boolean),
      hiddenTeachingStatement: editing.hiddenTeachingStatement.trim(),
      personalNotes: editing.personalNotes.trim(),
      dateLabel: editing.dateLabel.trim() || getTodayIso(),
    });
    setEditing(null);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="navy" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Apostle Ankit Sajwan Sermon Library"
          title="Word & Study Notes"
          description="Manage full YouTube sermons, Shorts, timestamped clips, weekly recaps, hidden teaching statements, Bible references, verified quotes, and study notes independently of the UI."
          accent="gold"
          action={
            <button type="button" className={styles.primaryBtn} onClick={startNew}>
              <PlusIcon size={16} />
              Add Sermon Record
            </button>
          }
        />

        <div className={styles.filters} role="tablist" aria-label="Filter sermons by type">
          {(['all', 'full-sermon', 'short', 'timestamped-clip', 'weekly-recap'] as const).map((key) => (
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
          ))}
        </div>

        {editing ? (
          <form className={styles.editor} onSubmit={handleSave}>
            <h2 className={styles.editorTitle}>Edit Sermon Record</h2>

            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Title</span>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  placeholder="Sermon or teaching title…"
                />
              </label>
              <label className={styles.field}>
                <span>Video Type</span>
                <select
                  value={editing.videoType}
                  onChange={(e) => setEditing({ ...editing, videoType: e.target.value as VideoType })}
                >
                  {Object.entries(VIDEO_TYPE_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>YouTube URL</span>
                <input
                  type="url"
                  value={editing.url}
                  onChange={(e) => setEditing({ ...editing, url: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=…"
                />
              </label>
              <div className={styles.timeGrid}>
                <label className={styles.field}>
                  <span>Start Time</span>
                  <input
                    type="text"
                    value={editing.startTime}
                    onChange={(e) => setEditing({ ...editing, startTime: e.target.value })}
                    placeholder="e.g. 12:30"
                  />
                </label>
                <label className={styles.field}>
                  <span>End Time</span>
                  <input
                    type="text"
                    value={editing.endTime}
                    onChange={(e) => setEditing({ ...editing, endTime: e.target.value })}
                    placeholder="e.g. 15:45"
                  />
                </label>
              </div>
            </div>

            <label className={styles.field}>
              <span>Bible References (comma-separated)</span>
              <input
                type="text"
                value={refsText}
                onChange={(e) => setRefsText(e.target.value)}
                placeholder="Romans 5:1, Colossians 2:6–7"
              />
            </label>

            <label className={styles.field}>
              <span>Verified Quotes (one per line — only real verified quotations)</span>
              <textarea
                rows={3}
                value={quotesText}
                onChange={(e) => setQuotesText(e.target.value)}
                placeholder="Paste verified direct quotes here only when confirmed…"
              />
            </label>

            <label className={styles.field}>
              <span>Hidden Teaching Statement (revealed on click)</span>
              <input
                type="text"
                value={editing.hiddenTeachingStatement}
                onChange={(e) => setEditing({ ...editing, hiddenTeachingStatement: e.target.value })}
                placeholder="Optional takeaway revealed when Smarty clicks to unveil…"
              />
            </label>

            <label className={styles.field}>
              <span>Personal Notes</span>
              <textarea
                rows={4}
                value={editing.personalNotes}
                onChange={(e) => setEditing({ ...editing, personalNotes: e.target.value })}
                placeholder="Write study notes, context, or reflections…"
              />
            </label>

            <div className={styles.editorActions}>
              <button type="submit" className={styles.primaryBtn}>
                Save Record
              </button>
              <button type="button" className={styles.secondaryBtn} onClick={() => setEditing(null)}>
                Cancel
              </button>
            </div>
          </form>
        ) : null}

        {filtered.length === 0 ? (
          <p className={styles.empty}>No sermon records match this filter yet.</p>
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
                        {record.startTime ? ` · ${record.startTime}` : ''}
                        {record.endTime ? `–${record.endTime}` : ''}
                      </p>
                      <h2 className={styles.cardTitle}>{record.title}</h2>
                    </div>
                    <div className={styles.tools}>
                      <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => openEditor(record)}
                        aria-label={`Edit ${record.title}`}
                      >
                        <EditIcon size={15} />
                      </button>
                      <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => deleteSermon(record.id)}
                        aria-label={`Delete ${record.title}`}
                      >
                        <TrashIcon size={15} />
                      </button>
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
                  ) : (
                    <p className={styles.noVideo}>
                      No verified YouTube URL attached yet — click the edit icon to add a full sermon, Short, or timestamped clip.
                    </p>
                  )}

                  {record.bibleReferences.length > 0 ? (
                    <div className={styles.refsRow}>
                      {record.bibleReferences.map((ref) => (
                        <span key={ref} className={styles.refChip}>
                          {ref}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {record.verifiedQuotes.length > 0 ? (
                    <div className={styles.quoteBlock}>
                      <p className={styles.blockLabel}>Verified Quotes</p>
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
                        {revealed ? 'Hide teaching statement' : 'Reveal hidden teaching statement'}
                      </button>
                      {revealed ? (
                        <p className={styles.hiddenText}>{record.hiddenTeachingStatement}</p>
                      ) : null}
                    </div>
                  ) : null}

                  {record.personalNotes ? (
                    <div className={styles.notesBlock}>
                      <p className={styles.blockLabel}>Personal Notes</p>
                      <p className={styles.notesText}>{record.personalNotes}</p>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
