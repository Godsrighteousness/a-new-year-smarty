import { useMemo, useRef, useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  EditIcon,
  EyeIcon,
  FileTextIcon,
  HeartIcon,
  PlusIcon,
  TrashIcon,
} from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import type { JournalEntry, JournalTab } from '../../types/sanctuary';
import { exportJournalsToPdf } from '../../utils/journalPdf';
import { toIsoDate } from '../../utils/plannerHelpers';
import { createId, getTodayIso } from '../../utils/storage';
import styles from './JournalsPage.module.css';

const TAB_LABELS: Record<JournalTab, string> = {
  diary: 'Daily Journal',
  gratitude: 'Gratitude Journal',
  prayer: 'Prayer Journal',
  'answered-prayers': 'Answered Prayers',
  'sermon-reflections': 'Sermon Reflections',
};

const ALL_TABS: readonly JournalTab[] = [
  'diary',
  'gratitude',
  'prayer',
  'answered-prayers',
  'sermon-reflections',
];

const MOOD_PRESETS = [
  'Peaceful',
  'Thankful',
  'Hopeful',
  'Reflective',
  'Heavy',
  'Tired',
  'Joyful',
  'Honest',
] as const;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function renderInlineMarkdown(line: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={`${keyPrefix}-b-${partIdx}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(<em key={`${keyPrefix}-i-${partIdx}`}>{token.slice(1, -1)}</em>);
    }
    partIdx += 1;
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

function JournalRichBody({ content, className }: { content: string; className: string }) {
  if (!content.trim()) {
    return <p className={className}>(Empty note)</p>;
  }

  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyIdx: number) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`ul-${keyIdx}`} className={styles.mdList}>
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item, `li-${keyIdx}-${idx}`)}</li>
          ))}
        </ul>,
      );
      listItems = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (/^[•-]\s+/.test(trimmed)) {
      listItems.push(trimmed.replace(/^[•-]\s+/, ''));
      return;
    }
    flushList(idx);

    if (/^>\s?/.test(trimmed)) {
      blocks.push(
        <blockquote key={`bq-${idx}`} className={styles.mdQuote}>
          {renderInlineMarkdown(trimmed.replace(/^>\s?/, ''), `bq-${idx}`)}
        </blockquote>,
      );
      return;
    }
    if (!trimmed) {
      blocks.push(<div key={`sp-${idx}`} className={styles.mdSpacer} aria-hidden="true" />);
      return;
    }
    blocks.push(
      <p key={`p-${idx}`} className={styles.mdParagraph}>
        {renderInlineMarkdown(line, `p-${idx}`)}
      </p>,
    );
  });

  flushList(lines.length);
  return <div className={className}>{blocks}</div>;
}

export function JournalsPage() {
  const {
    state,
    saveJournalEntry,
    toggleFavoriteJournal,
    deleteJournalEntry,
    exportBackup,
  } = useAppData();

  const [tab, setTab] = useState<'all' | JournalTab>('diary');
  const [query, setQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [tagsText, setTagsText] = useState('');
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const entry of state.journals) {
      for (const t of entry.tags) {
        if (t.trim()) {
          set.add(t.trim());
        }
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [state.journals]);

  const entryDatesSet = useMemo(
    () => new Set(state.journals.map((e) => e.dateIso)),
    [state.journals],
  );

  const visibleEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.journals
      .filter((entry) => tab === 'all' || entry.kind === tab)
      .filter((entry) => !favoritesOnly || Boolean(entry.isFavorite))
      .filter((entry) => !selectedTag || entry.tags.includes(selectedTag))
      .filter((entry) => !dateFrom || entry.dateIso >= dateFrom)
      .filter((entry) => !dateTo || entry.dateIso <= dateTo)
      .filter(
        (entry) =>
          !q ||
          entry.title.toLowerCase().includes(q) ||
          entry.content.toLowerCase().includes(q) ||
          (entry.scriptureRef ?? '').toLowerCase().includes(q) ||
          entry.tags.some((t) => t.toLowerCase().includes(q)) ||
          entry.mood.toLowerCase().includes(q),
      )
      .sort((a, b) => b.dateIso.localeCompare(a.dateIso));
  }, [dateFrom, dateTo, favoritesOnly, query, selectedTag, state.journals, tab]);

  const calendarCells = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: ({ iso: string; day: number; hasEntry: boolean } | null)[] = [];
    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = toIsoDate(year, month, day);
      cells.push({ iso, day, hasEntry: entryDatesSet.has(iso) });
    }
    return cells;
  }, [calendarMonth, entryDatesSet]);

  const startNew = () => {
    const targetKind: JournalTab = tab === 'all' ? 'diary' : tab;
    setEditing({
      id: createId('jr'),
      kind: targetKind,
      title: '',
      content: '',
      dateIso: getTodayIso(),
      tags: [],
      mood: 'Peaceful',
      scriptureRef: '',
      isFavorite: false,
      isPrivateVeil: state.settings.journalVeilDefault,
      updatedAt: getTodayIso(),
    });
    setTagsText('');
  };

  const openEdit = (entry: JournalEntry) => {
    setEditing({ ...entry });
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
      scriptureRef: (editing.scriptureRef ?? '').trim(),
      isFavorite: Boolean(editing.isFavorite),
      isPrivateVeil: editing.isPrivateVeil,
    });
    setEditing(null);
  };

  const insertFormat = (prefix: string, suffix = '') => {
    const ta = textareaRef.current;
    if (!ta || !editing) {
      return;
    }
    const start = ta.selectionStart ?? editing.content.length;
    const end = ta.selectionEnd ?? start;
    const selected = editing.content.slice(start, end);
    const replacement = `${prefix}${selected || 'text'}${suffix}`;
    const next =
      editing.content.slice(0, start) + replacement + editing.content.slice(end);
    setEditing({ ...editing, content: next });
    window.requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + prefix.length, start + prefix.length + (selected.length || 4));
    });
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const runPdfExport = (
    list: readonly JournalEntry[],
    title: string,
    subtitle: string,
  ) => {
    const res = exportJournalsToPdf(list, title, subtitle);
    if (!res.ok) {
      setPdfNotice(res.error);
    } else {
      setPdfNotice(`Opened print-ready PDF preview for ${list.length} ${list.length === 1 ? 'entry' : 'entries'}. Choose “Save as PDF” in the dialog.`);
    }
    window.setTimeout(() => setPdfNotice(null), 5000);
  };

  const monthLabel = new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
  }).format(calendarMonth);

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="ivory" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Private Local Pages"
          title="Personal Journals"
          description="Daily reflections, gratitude, prayers, answered prayers, and sermon notes — with calendar browsing, tags, favourites, JSON backup, and print-ready PDF exports."
          accent="gold"
          action={
            <div className={styles.headerActions}>
              <button type="button" className={styles.secondaryBtn} onClick={exportBackup}>
                <DownloadIcon size={15} />
                JSON Backup
              </button>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() =>
                  runPdfExport(
                    state.journals,
                    'Complete Personal Journal',
                    'All saved notebooks exported from A New Year, Smarty',
                  )
                }
              >
                <FileTextIcon size={15} />
                Full PDF
              </button>
              <button type="button" className={styles.primaryBtn} onClick={startNew}>
                <PlusIcon size={15} />
                New Entry
              </button>
            </div>
          }
        />

        {pdfNotice ? (
          <p className={styles.notice} role="status" aria-live="polite">
            {pdfNotice}
          </p>
        ) : null}

        {/* Notebook Category Tabs */}
        <div className={styles.tabs} role="tablist" aria-label="Journal notebooks">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'all'}
            className={`${styles.tabBtn} ${tab === 'all' ? styles.tabActive : ''}`}
            onClick={() => setTab('all')}
          >
            All Notebooks ({state.journals.length})
          </button>
          {ALL_TABS.map((key) => {
            const count = state.journals.filter((e) => e.kind === key).length;
            return (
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
                {TAB_LABELS[key]} {count > 0 ? `(${count})` : ''}
              </button>
            );
          })}
        </div>

        {/* Search, Calendar, Favourites & Date-Range Export Bar */}
        <div className={`${styles.filterPanel} liquid-glass`}>
          <div className={styles.toolbarRow}>
            <label htmlFor="journal-search" className="sr-only">
              Search journal entries
            </label>
            <input
              id="journal-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, entries, moods, Scripture, or tags…"
              className={styles.searchInput}
            />

            <div className={styles.toolbarBtns}>
              <button
                type="button"
                className={`${styles.chipBtn} ${favoritesOnly ? styles.chipActive : ''}`}
                onClick={() => setFavoritesOnly((prev) => !prev)}
                aria-pressed={favoritesOnly}
              >
                <HeartIcon size={13} filled={favoritesOnly} />
                Favourites
              </button>
              <button
                type="button"
                className={`${styles.chipBtn} ${calendarOpen ? styles.chipActive : ''}`}
                onClick={() => setCalendarOpen((prev) => !prev)}
                aria-expanded={calendarOpen}
              >
                <CalendarIcon size={13} />
                Calendar
              </button>
            </div>
          </div>

          <div className={styles.rangeRow}>
            <label className={styles.dateField}>
              <span>From</span>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className={styles.dateInput}
              />
            </label>
            <label className={styles.dateField}>
              <span>To</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className={styles.dateInput}
              />
            </label>
            {(dateFrom || dateTo || selectedTag) ? (
              <button
                type="button"
                className={styles.clearLink}
                onClick={() => {
                  setDateFrom('');
                  setDateTo('');
                  setSelectedTag(null);
                }}
              >
                Clear filters
              </button>
            ) : null}
            <button
              type="button"
              className={styles.rangeExportBtn}
              onClick={() =>
                runPdfExport(
                  visibleEntries,
                  tab === 'all' ? 'Filtered Journal Selection' : TAB_LABELS[tab],
                  dateFrom || dateTo
                    ? `Date range: ${dateFrom || 'Start'} to ${dateTo || 'Today'}`
                    : 'Current filtered entries',
                )
              }
            >
              <FileTextIcon size={13} />
              Export Selection PDF ({visibleEntries.length})
            </button>
          </div>

          {allTags.length > 0 ? (
            <div className={styles.tagFilterRow}>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`${styles.tagChip} ${selectedTag === tag ? styles.tagChipActive : ''}`}
                  onClick={() => setSelectedTag((prev) => (prev === tag ? null : tag))}
                >
                  #{tag}
                </button>
              ))}
            </div>
          ) : null}

          {calendarOpen ? (
            <div className={styles.calendarBox}>
              <div className={styles.calHead}>
                <button
                  type="button"
                  className={styles.calNavBtn}
                  onClick={() =>
                    setCalendarMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
                  }
                  aria-label="Previous month"
                >
                  <ChevronLeftIcon size={15} />
                </button>
                <span className={styles.calMonthLabel}>{monthLabel}</span>
                <button
                  type="button"
                  className={styles.calNavBtn}
                  onClick={() =>
                    setCalendarMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
                  }
                  aria-label="Next month"
                >
                  <ChevronRightIcon size={15} />
                </button>
              </div>
              <div className={styles.calWeekdays} aria-hidden="true">
                {WEEKDAYS.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </div>
              <div className={styles.calGrid}>
                {calendarCells.map((cell, idx) =>
                  cell ? (
                    <button
                      key={cell.iso}
                      type="button"
                      className={`${styles.calDay} ${dateFrom === cell.iso && dateTo === cell.iso ? styles.calDaySelected : ''}`}
                      onClick={() => {
                        setDateFrom(cell.iso);
                        setDateTo(cell.iso);
                      }}
                    >
                      <span>{cell.day}</span>
                      {cell.hasEntry ? <span className={styles.calDot} aria-hidden="true" /> : null}
                    </button>
                  ) : (
                    <span key={`empty-${idx}`} />
                  ),
                )}
              </div>
            </div>
          ) : null}
        </div>

        {/* Accessible Entry Editor */}
        {editing ? (
          <form className={`${styles.editor} liquid-glass`} onSubmit={handleSave}>
            <h2 className={styles.editorTitle}>
              {editing.title ? `Edit — ${TAB_LABELS[editing.kind]}` : `New — ${TAB_LABELS[editing.kind]}`}
            </h2>
            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Notebook Category</span>
                <select
                  value={editing.kind}
                  onChange={(e) =>
                    setEditing({ ...editing, kind: e.target.value as JournalTab })
                  }
                >
                  {ALL_TABS.map((k) => (
                    <option key={k} value={k}>
                      {TAB_LABELS[k]}
                    </option>
                  ))}
                </select>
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
                <span>Title</span>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  placeholder="Give this reflection a quiet title…"
                />
              </label>
              <label className={styles.field}>
                <span>Scripture reference (optional)</span>
                <input
                  type="text"
                  value={editing.scriptureRef ?? ''}
                  onChange={(e) => setEditing({ ...editing, scriptureRef: e.target.value })}
                  placeholder="e.g. Psalm 23:1–3, Colossians 2:6–7"
                />
              </label>
            </div>

            <div className={styles.field}>
              <span>Mood</span>
              <div className={styles.moodRow}>
                {MOOD_PRESETS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`${styles.moodPill} ${editing.mood === m ? styles.moodPillActive : ''}`}
                    onClick={() => setEditing({ ...editing, mood: m })}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={editing.mood}
                onChange={(e) => setEditing({ ...editing, mood: e.target.value })}
                placeholder="Or type your own mood word…"
              />
            </div>

            <label className={styles.field}>
              <span>Tags (comma-separated)</span>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="grace, family, breakthrough, sermon"
              />
            </label>

            <div className={styles.field}>
              <div className={styles.richToolbar} role="toolbar" aria-label="Text formatting helpers">
                <button type="button" onClick={() => insertFormat('**', '**')}>
                  Bold
                </button>
                <button type="button" onClick={() => insertFormat('*', '*')}>
                  Italic
                </button>
                <button type="button" onClick={() => insertFormat('> ')}>
                  Quote
                </button>
                <button type="button" onClick={() => insertFormat('• ')}>
                  Bullet
                </button>
              </div>
              <textarea
                ref={textareaRef}
                rows={8}
                value={editing.content}
                onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                placeholder="Write freely, honestly, and without pressure…"
              />
            </div>

            <div className={styles.togglesRow}>
              <label className={styles.veilToggle}>
                <input
                  type="checkbox"
                  checked={editing.isPrivateVeil}
                  onChange={(e) => setEditing({ ...editing, isPrivateVeil: e.target.checked })}
                />
                <span>Keep veiled until clicked open</span>
              </label>

              <label className={styles.veilToggle}>
                <input
                  type="checkbox"
                  checked={Boolean(editing.isFavorite)}
                  onChange={(e) => setEditing({ ...editing, isFavorite: e.target.checked })}
                />
                <span>Mark as favourite</span>
              </label>
            </div>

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

        {/* Entries List */}
        {visibleEntries.length === 0 ? (
          <div className={styles.emptyCard}>
            <p className={styles.emptyTitle}>This notebook is still quiet and open.</p>
            <p className={styles.emptySub}>
              {query || dateFrom || dateTo || selectedTag || favoritesOnly
                ? 'No entries match your active filters. Try clearing them to see all saved reflections.'
                : `Click “New Entry” whenever you’re ready to write in your ${tab === 'all' ? 'personal journals' : TAB_LABELS[tab].toLowerCase()}.`}
            </p>
          </div>
        ) : (
          <ul className={styles.entries}>
            {visibleEntries.map((entry) => {
              const hidden = entry.isPrivateVeil && !revealedIds.includes(entry.id);
              const confirmingDelete = confirmDeleteId === entry.id;
              return (
                <li key={entry.id} className={`${styles.entryCard} paper-surface`}>
                  <div className={styles.entryInner}>
                    <div className={styles.entryTop}>
                      <div>
                        <p className={styles.entryMeta}>
                          {TAB_LABELS[entry.kind]} · {entry.dateIso} · {entry.mood}
                        </p>
                        <h3 className={styles.entryTitle}>{entry.title}</h3>
                        {entry.scriptureRef ? (
                          <p className={styles.entryScripture}>Scripture: {entry.scriptureRef}</p>
                        ) : null}
                      </div>

                      <div className={styles.entryTools}>
                        <button
                          type="button"
                          className={`${styles.paperBtn} ${entry.isFavorite ? styles.paperFav : ''}`}
                          onClick={() => toggleFavoriteJournal(entry.id)}
                          aria-label={entry.isFavorite ? `Remove ${entry.title} from favourites` : `Favourite ${entry.title}`}
                          aria-pressed={Boolean(entry.isFavorite)}
                        >
                          <HeartIcon size={14} filled={Boolean(entry.isFavorite)} />
                        </button>
                        <button
                          type="button"
                          className={styles.paperBtn}
                          onClick={() =>
                            runPdfExport(
                              [entry],
                              entry.title,
                              `${TAB_LABELS[entry.kind]} · ${entry.dateIso}`,
                            )
                          }
                          aria-label={`Export ${entry.title} as PDF`}
                          title="Export single entry as PDF"
                        >
                          <FileTextIcon size={14} />
                        </button>
                        {entry.isPrivateVeil ? (
                          <button
                            type="button"
                            className={styles.paperBtn}
                            onClick={() => toggleReveal(entry.id)}
                            aria-label={hidden ? `Reveal ${entry.title}` : `Hide ${entry.title}`}
                          >
                            <EyeIcon size={14} off={!hidden} />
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
                          onClick={() => setConfirmDeleteId(confirmingDelete ? null : entry.id)}
                          aria-label={`Delete ${entry.title}`}
                        >
                          <TrashIcon size={14} />
                        </button>
                      </div>
                    </div>

                    {confirmingDelete ? (
                      <div className={styles.confirmDelete}>
                        <span>Delete this journal entry permanently?</span>
                        <button
                          type="button"
                          className={styles.confirmDeleteBtn}
                          onClick={() => {
                            deleteJournalEntry(entry.id);
                            setConfirmDeleteId(null);
                          }}
                        >
                          Yes, Delete
                        </button>
                        <button
                          type="button"
                          className={styles.cancelDeleteBtn}
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : null}

                    <JournalRichBody
                      content={entry.content}
                      className={`${styles.entryBody} ${hidden ? styles.blurred : ''}`}
                    />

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
