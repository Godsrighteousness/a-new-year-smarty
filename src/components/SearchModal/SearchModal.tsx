import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAppData } from '../../context/AppDataContext';
import { CARE_REMINDERS } from '../../data/caredForData';
import { DECLARATION_CHAPTERS, PROMISES_OF_GOD_LIBRARY } from '../../data/declarationsData';
import { FRIENDSHIP_SMALL_NOTES } from '../../data/friendshipData';
import { HEAVY_HEART_TOPICS } from '../../data/heavyHeartData';
import { OPEN_WHEN_ENTRIES } from '../../data/openWhenData';
import { PRAYER_JAR_ENTRIES } from '../../data/prayerJarData';
import { QUIET_ROOM_DEVOTIONALS } from '../../data/quietRoomData';
import { GOSPEL_FOUNDATIONS, THIRTY_DAYS_DEVOTIONAL } from '../../data/rootedData';
import { TRUTH_PAIRS } from '../../data/truthSetsFreeData';
import { VERIFIED_SERMONS } from '../../data/verifiedSermons';
import type { RouteId, SearchResultItem } from '../../types/sanctuary';
import { CloseIcon, SearchIcon } from '../Icons/SanctuaryIcons';
import styles from './SearchModal.module.css';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (routeId: RouteId) => void;
}

export function SearchModal({ isOpen, onClose, onNavigate }: SearchModalProps) {
  const { state } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const index = useMemo<Array<SearchResultItem & { searchText?: string }>>(() => {
    const items: Array<SearchResultItem & { searchText?: string }> = [];

    for (const letter of state.letters) {
      items.push({
        id: `l-${letter.id}`,
        routeId: 'letters',
        moduleLabel: 'Letters',
        title: letter.title,
        snippet: letter.body.slice(0, 110),
      });
    }
    for (const ow of OPEN_WHEN_ENTRIES) {
      items.push({
        id: `ow-${ow.id}`,
        routeId: 'open-when',
        moduleLabel: 'Open When',
        title: ow.prompt,
        snippet: `${ow.scriptureReference} — ${ow.originalReflection.slice(0, 95)}`,
      });
    }
    for (const hh of HEAVY_HEART_TOPICS) {
      items.push({
        id: `hh-${hh.id}`,
        routeId: 'heavy-heart',
        moduleLabel: 'Whenever Your Heart Feels Heavy',
        title: hh.title,
        snippet: `${hh.scriptureReference} — ${hh.reflection.slice(0, 95)}`,
      });
    }
    for (const dc of DECLARATION_CHAPTERS) {
      items.push({
        id: `dc-${dc.id}`,
        routeId: 'declarations',
        moduleLabel: 'Declaration Book',
        title: dc.chapterTitle,
        snippet: `${dc.scriptureReference} (${dc.translation}) — ${dc.declarations[0]}`,
      });
    }
    for (const pr of PROMISES_OF_GOD_LIBRARY) {
      items.push({
        id: `pr-${pr.id}`,
        routeId: 'declarations',
        moduleLabel: 'Promises of God',
        title: pr.title,
        snippet: `${pr.scriptureReference} (${pr.translation}) — ${pr.contextExplanation.slice(0, 90)}`,
      });
    }
    for (const qr of QUIET_ROOM_DEVOTIONALS) {
      items.push({
        id: `qr-${qr.id}`,
        routeId: 'quiet-room',
        moduleLabel: 'Quiet Room Devotional',
        title: qr.topic,
        snippet: `${qr.scriptureReference} — ${qr.reflection.slice(0, 95)}`,
      });
    }
    for (const fn of FRIENDSHIP_SMALL_NOTES) {
      items.push({
        id: `fn-${fn.id}`,
        routeId: 'friendship',
        moduleLabel: 'A Little Place for You',
        title: fn.title,
        snippet: fn.body.slice(0, 95),
      });
    }
    for (const cr of CARE_REMINDERS) {
      items.push({
        id: `cr-${cr.id}`,
        routeId: 'cared-for',
        moduleLabel: 'You Are Cared For',
        title: cr.question,
        snippet: cr.gentleNote.slice(0, 95),
      });
    }
    for (const tp of TRUTH_PAIRS) {
      items.push({
        id: `tp-${tp.id}`,
        routeId: 'truth',
        moduleLabel: 'Truth Sets Us Free',
        title: tp.theme,
        snippet: `${tp.scriptureRef} — ${tp.truth.slice(0, 95)}`,
      });
    }
    for (const p of PRAYER_JAR_ENTRIES) {
      items.push({
        id: `p-${p.id}`,
        routeId: 'prayer-jar',
        moduleLabel: `Prayer Jar · ${p.category}`,
        title: `#${p.number} ${p.title}`,
        snippet: p.text.slice(0, 105),
      });
    }
    for (const f of GOSPEL_FOUNDATIONS) {
      items.push({
        id: `gf-${f.id}`,
        routeId: 'rooted',
        moduleLabel: 'Rooted in Christ',
        title: f.title,
        snippet: `${f.scriptureRef} — ${f.summary}`,
      });
    }
    for (const d of THIRTY_DAYS_DEVOTIONAL) {
      items.push({
        id: `d-${d.day}`,
        routeId: 'thirty-days',
        moduleLabel: '30 Days With God',
        title: `Day ${d.day}: ${d.title}`,
        snippet: `${d.scriptureReference} — ${d.reflection}`,
      });
    }
    for (const vs of VERIFIED_SERMONS) {
      const speakerBadge = vs.speaker.isGuestSpeaker
        ? 'Guest Speaker · Stan (at ASM)'
        : vs.speaker.name;
      const allRefs = [
        ...vs.scriptures.explicitlyMentioned,
        ...vs.scriptures.suggestedCrossReferences,
      ];
      const takeawayText = vs.keyTakeaways.map((t) => `${t.title} ${t.summary}`).join(' ');
      const clipText = vs.clips.map((c) => `${c.title} ${c.keyTeaching} ${c.description}`).join(' ');
      items.push({
        id: `vs-${vs.id}`,
        routeId: 'sermons',
        moduleLabel: vs.speaker.isGuestSpeaker
          ? `Sermon Library · Guest (${vs.editionType})`
          : `Sermon Library · ${vs.editionType}`,
        title: vs.title,
        snippet: `${speakerBadge} · ${vs.scriptures.explicitlyMentioned.slice(0, 3).join(', ')} — ${vs.shortDescription.slice(0, 72)}`,
        searchText: [
          vs.title,
          vs.verifiedYouTubeTitle,
          speakerBadge,
          vs.speaker.name,
          vs.editionType,
          vs.centralMessage,
          vs.mostImportantLesson,
          vs.shortDescription,
          ...vs.categories,
          ...allRefs,
          takeawayText,
          clipText,
        ]
          .join(' ')
          .toLowerCase(),
      });
    }
    for (const s of state.sermons) {
      items.push({
        id: `s-${s.id}`,
        routeId: 'sermons',
        moduleLabel: 'Sermon Library',
        title: s.title,
        snippet: [s.speaker, ...s.bibleReferences, s.personalNotes].filter(Boolean).join(' · ').slice(0, 110),
      });
    }
    for (const t of state.tracks) {
      items.push({
        id: `tr-${t.id}`,
        routeId: 'worship',
        moduleLabel: 'Worship Room',
        title: t.title,
        snippet: `${t.artistOrLabel} · ${t.notes}`.slice(0, 100),
      });
    }
    for (const j of state.journals) {
      items.push({
        id: `j-${j.id}`,
        routeId: 'journals',
        moduleLabel: `Journals · ${j.kind}`,
        title: j.title,
        snippet: j.isPrivateVeil ? 'Hidden private entry — open Journals to view.' : j.content.slice(0, 105),
      });
    }
    for (const task of state.tasks) {
      items.push({
        id: `tk-${task.id}`,
        routeId: 'planner',
        moduleLabel: 'Planner Task',
        title: task.title,
        snippet: `${task.dateIso} · ${task.priority} priority`,
      });
    }
    for (const goal of state.weeklyGoals) {
      items.push({
        id: `gl-${goal.id}`,
        routeId: 'goals',
        moduleLabel: 'Dreams & Goal Maker',
        title: goal.title,
        snippet: `${goal.current} / ${goal.target} ${goal.unit}`,
      });
    }

    return items;
  }, [state.journals, state.letters, state.sermons, state.tasks, state.tracks, state.weeklyGoals]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return index.slice(0, 10);
    }
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.snippet.toLowerCase().includes(trimmed) ||
          item.moduleLabel.toLowerCase().includes(trimmed) ||
          (item.searchText ? item.searchText.includes(trimmed) : false),
      )
      .slice(0, 24);
  }, [index, query]);

  const handleSelect = (routeId: RouteId) => {
    onNavigate(routeId);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.div
          key="search-overlay"
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Search across A New Year, Smarty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.dialog}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.inputRow}>
              <SearchIcon size={18} className={styles.searchIcon} />
              <label htmlFor="global-search-input" className="sr-only">
                Search prayers, letters, sermons, devotionals, planner, and journals
              </label>
              <input
                ref={inputRef}
                id="global-search-input"
                type="search"
                autoComplete="off"
                placeholder="Search prayers, Open When, sermons, devotionals…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={styles.input}
              />
              <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close search">
                <CloseIcon size={16} />
              </button>
            </div>

            <div className={styles.results} aria-live="polite">
              {results.length === 0 ? (
                <p className={styles.empty}>
                  No matches found for “{query}”. Try searching for peace, grace, Colossians, or a task name.
                </p>
              ) : (
                <ul className={styles.list}>
                  {results.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.resultItem}
                        onClick={() => handleSelect(item.routeId)}
                      >
                        <span className={styles.moduleTag}>{item.moduleLabel}</span>
                        <span className={styles.itemTitle}>{item.title}</span>
                        <span className={styles.itemSnippet}>{item.snippet}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
