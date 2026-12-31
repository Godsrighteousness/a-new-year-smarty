import { useMemo, useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import {
  DownloadIcon,
  EditIcon,
  EyeIcon,
  PlusIcon,
  TrashIcon,
} from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import type { JournalEntry, JournalTab } from '../../types/sanctuary';
import { createId, getTodayIso } from '../../utils/storage';
import styles from './JournalsPage.module.css';

const TAB_LABELS: Record<JournalTab, string> = {
  diary: 'Personal Diary',
  gratitude: 'Gratitude Journal',
  prayer: 'Prayer Journal',
};

export function JournalsPage() {
  const { state, saveJournalEntry, deleteJournalEntry, exportBackup } = useAppData();
  const [tab, setTab] = useState<JournalTab>('diary');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [tagsText, setTagsText] = useState('');
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const visibleEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.journals
      .filter((entry) => entry.kind === tab)
      .filter(
        (entry) =>
          !q ||
          entry.title.toLowerCase().includes(q) ||
          entry.content.toLowerCase().includes(q) ||
          entry.tags.some((t) => t.toLowerCase().includes(q)),
      );
  }, [query, state.journals, tab]);

  const startNew = () => {
    setEditing({
      id: createId('jr'),
      kind: tab,
      title: '',
      content: '',
      dateIso: getTodayIso(),
      tags: [],
      mood: 'Peaceful',
      isPrivateVeil: state.settings.journalVeilDefault,
      updatedAt: getTodayIso(),
    });
    setTagsText('');
  };

  const openEdit = (entry: JournalEntry) => {
    setEditing(entry);
    setTagsText(entry.tags.join(', '));
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing || !editing.title.trim()) {
      return;
    }
    saveJournalEntry({
      id: editing.id,
      kind: editing.kind,
      title: editing.title.trim(),
      content: editing.content,
      dateIso: editing.dateIso || getTodayIso(),
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      mood: editing.mood.trim() || 'Reflective',
      isPrivateVeil: editing.isPrivateVeil,
    });
    setEditing(null);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="ivory" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Private Local Pages"
          title="Journals"
          description="Keep a personal diary, gratitude list, and prayer journal privately in your browser — with a gentle privacy veil and one-click JSON backup export."
          accent="gold"
          action={
            <div className={styles.headerActions}>
              <button type="button" className={styles.secondaryBtn} onClick={exportBackup}>
                <DownloadIcon size={15} />
                Export Backup
              </button>
              <button type="button" className={styles.primaryBtn} onClick={startNew}>
                <PlusIcon size={15} />
                New Entry
              </button>
            </div>
          }
        />

        <div className={styles.toolbar}>
          <div className={styles.tabs} role="tablist" aria-label="Journal notebooks">
            {(['diary', 'gratitude', 'prayer'] as const).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={`${styles.tabBtn} ${tab === key ? styles.tabActive : ''}`}
                onClick={() => {
                  setTab(key);
                  setEditing(null);
                }}
              >
                {TAB_LABELS[key]}
              </button>
            ))}
          </div>

          <label htmlFor="journal-search" className="sr-only">
            Filter journal entries
          </label>
          <input
            id="journal-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter entries or tags…"
            className={styles.searchInput}
          />
        </div>

        {editing ? (
          <form className={styles.editor} onSubmit={handleSave}>
            <h2 className={styles.editorTitle}>
              {editing.title ? `Edit — ${TAB_LABELS[editing.kind]}` : `New — ${TAB_LABELS[editing.kind]}`}
            </h2>
            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Title</span>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  placeholder="Entry title…"
                />
              </label>
              <label className={styles.field}>
                <span>Date</span>
                <input
                  type="date"
                  value={editing.dateIso}
                  onChange={(e) => setEditing({ ...editing, dateIso: e.target.value })}
                />
              </label>
            </div>

            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Mood</span>
                <input
                  type="text"
                  value={editing.mood}
                  onChange={(e) => setEditing({ ...editing, mood: e.target.value })}
                  placeholder="Peaceful, Thankful, Honest…"
                />
              </label>
              <label className={styles.field}>
                <span>Tags (comma-separated)</span>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="evening, grace, family"
                />
              </label>
            </div>

            <label className={styles.field}>
              <span>Entry</span>
              <textarea
                rows={7}
                value={editing.content}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                placeholder="Write freely without pressure…"
              />
            </label>

            <label className={styles.veilToggle}>
              <input
                type="checkbox"
                checked={editing.isPrivateVeil}
                onChange={(e) => setEditing({ ...editing, isPrivateVeil: e.target.checked })}
              />
              <span>Keep veiled/blurred until clicked open</span>
            </label>

            <div className={styles.editorActions}>
              <button type="submit" className={styles.primaryBtn}>
                Save Entry
              </button>
              <button type="button" className={styles.secondaryBtn} onClick={() => setEditing(null)}>
                Cancel
              </button>
            </div>
          </form>
        ) : null}

        {visibleEntries.length === 0 ? (
          <div className={styles.emptyCard}>
            <p className={styles.emptyTitle}>This notebook is still quiet and open.</p>
            <p className={styles.emptySub}>
              Click “New Entry” to add your first note to your {TAB_LABELS[tab].toLowerCase()}.
            </p>
          </div>
        ) : (
          <ul className={styles.entries}>
            {visibleEntries.map((entry) => {
              const hidden = entry.isPrivateVeil && !revealedIds.includes(entry.id);
              return (
                <li key={entry.id} className={`${styles.entryCard} paper-surface`}>
                  <div className={styles.entryInner}>
                    <div className={styles.entryTop}>
                      <div>
                        <p className={styles.entryMeta}>
                          {entry.dateIso} · {entry.mood}
                        </p>
                        <h3 className={styles.entryTitle}>{entry.title}</h3>
                      </div>
                      <div className={styles.entryTools}>
                        {entry.isPrivateVeil ? (
                          <button
                            type="button"
                            className={styles.paperBtn}
                            onClick={() => toggleReveal(entry.id)}
                            aria-label={hidden ? `Reveal ${entry.title}` : `Hide ${entry.title}`}
                          >
                            <EyeIcon size={15} off={!hidden} />
                          </button>
                        ) : null}
                        <button
                          type="button"
                          className={styles.paperBtn}
                          onClick={() => openEdit(entry)}
                          aria-label={`Edit ${entry.title}`}
                        >
                          <EditIcon size={14} />
                        </button>
                        <button
                          type="button"
                          className={styles.paperBtn}
                          onClick={() => deleteJournalEntry(entry.id)}
                          aria-label={`Delete ${entry.title}`}
                        >
                          <TrashIcon size={14} />
                        </button>
                      </div>
                    </div>

                    <p className={`${styles.entryBody} ${hidden ? styles.blurred : ''}`}>
                      {entry.content || '(Empty note)'}
                    </p>

                    {entry.tags.length > 0 ? (
                      <div className={styles.tagsRow}>
                        {entry.tags.map((tag) => (
                          <span key={tag} className={styles.tag}>
                            #{tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
