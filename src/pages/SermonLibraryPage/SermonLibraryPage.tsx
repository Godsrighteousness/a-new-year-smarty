import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { RouteIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { PersonalReflectionPanel } from '../../components/PersonalReflectionPanel/PersonalReflectionPanel';
import { useAppData } from '../../context/AppDataContext';
import { VERIFIED_SERMONS, VERIFIED_SERMONS_LIBRARY } from '../../data/verifiedSermons';
import type {
  VerifiedSermonRecord,
  VideoType,
} from '../../types/sanctuary';
import { buildYouTubeClipEmbedUrl, buildYouTubeEmbedUrl } from '../../utils/youtube';
import styles from './SermonLibraryPage.module.css';

type SpeakerFilter = 'all' | 'apostle' | 'guest';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const VIDEO_TYPE_LABELS: Record<VideoType, string> = {
  'full-sermon': 'Full Sermon',
  short: 'YouTube Short',
  'timestamped-clip': 'Timestamped Clip',
  'weekly-recap': 'Weekly Recap',
};

const clipSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -18 : 18,
  }),
};

function getSpeakerBadgeLabel(sermon: VerifiedSermonRecord): string {
  if (sermon.speaker.isGuestSpeaker) {
    const shortName = sermon.speaker.name.split('(')[0]?.trim() || 'Guest';
    return `Guest Speaker · ${shortName} (at ASM)`;
  }
  return sermon.speaker.name;
}

interface ActivePlayerSelection {
  mode: 'full' | 'clip' | 'moment';
  index: number; // -1 for full
  startSeconds?: number;
  endSeconds?: number;
  label: string;
  rangeLabel: string;
  direction: number;
}

function VerifiedSermonCard({ sermon }: { sermon: VerifiedSermonRecord }) {
  const prefersReducedMotion = useReducedMotion();
  const [playerState, setPlayerState] = useState<ActivePlayerSelection>({
    mode: 'full',
    index: -1,
    label: sermon.editionType,
    rangeLabel: `Full summary · ${sermon.duration}`,
    direction: 0,
  });
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({
    takeaways: true,
    moments: false,
    application: false,
    prayer: false,
    balance: false,
  });

  const togglePanel = (key: string) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const selectFullSummary = () => {
    setPlayerState((prev) => ({
      mode: 'full',
      index: -1,
      label: sermon.editionType,
      rangeLabel: `Full summary · ${sermon.duration}`,
      direction: prev.index >= 0 ? -1 : 0,
    }));
  };

  const selectClip = (clipIndex: number) => {
    const clip = sermon.clips[clipIndex];
    if (!clip) {
      return;
    }
    setPlayerState((prev) => ({
      mode: 'clip',
      index: clipIndex,
      startSeconds: clip.startSeconds,
      endSeconds: clip.endSeconds,
      label: clip.title,
      rangeLabel: `${clip.startTime}–${clip.endTime} · ${clip.duration}`,
      direction: clipIndex >= prev.index ? 1 : -1,
    }));
  };

  const selectMomentTimestamp = (momentIndex: number) => {
    const moment = sermon.heartTouchingMoments[momentIndex];
    if (!moment) {
      return;
    }
    setPlayerState((prev) => ({
      mode: 'moment',
      index: momentIndex,
      startSeconds: moment.startSeconds,
      label: moment.title,
      rangeLabel: `Starts at ${moment.startTime}`,
      direction: momentIndex >= prev.index ? 1 : -1,
    }));
  };

  const embedUrl =
    playerState.mode === 'clip'
      ? buildYouTubeClipEmbedUrl(
          sermon.links.videoId,
          playerState.startSeconds,
          playerState.endSeconds,
        )
      : playerState.mode === 'moment'
        ? buildYouTubeClipEmbedUrl(sermon.links.videoId, playerState.startSeconds)
        : buildYouTubeClipEmbedUrl(sermon.links.videoId);

  const playerKey = `${sermon.id}-${playerState.mode}-${playerState.index}`;
  const isGuest = sermon.speaker.isGuestSpeaker;
  const quote = sermon.verifiedShortQuotation;
  const showDirectQuote = Boolean(quote && quote.isDirectQuote === true && quote.text.trim());

  return (
    <article className={`${styles.sermonCard} liquid-glass`} aria-labelledby={`sermon-title-${sermon.id}`}>
      {/* Header & Strict Speaker Attribution */}
      <header className={styles.sermonHeader}>
        <div className={styles.badgesRow}>
          <span className={`${styles.speakerBadge} ${isGuest ? styles.speakerGuest : styles.speakerApostle}`}>
            {getSpeakerBadgeLabel(sermon)}
          </span>
          <span className={styles.editionBadge}>{sermon.editionType}</span>
          <span className={styles.metaText}>
            {sermon.serviceDateNote} · {sermon.duration}
          </span>
        </div>

        <h2 id={`sermon-title-${sermon.id}`} className={styles.sermonTitle}>
          {sermon.title}
        </h2>

        <p className={styles.sermonShortDesc}>{sermon.shortDescription}</p>

        {isGuest ? (
          <p className={styles.guestNotice} role="note">
            {sermon.speaker.attributionNote}
          </p>
        ) : null}

        <div className={styles.categoryRow}>
          {sermon.categories.map((cat) => (
            <span key={cat} className={styles.categoryChip}>
              {cat}
            </span>
          ))}
        </div>
      </header>

      {/* Player + Timestamped Clip Switcher */}
      <section className={styles.playerSection} aria-label={`Video player for ${sermon.title}`}>
        <div className={styles.playerTopBar}>
          <div className={styles.playerStatus}>
            <span className={styles.nowPlayingEyebrow}>
              {playerState.mode === 'full'
                ? 'Now playing · Full summary'
                : playerState.mode === 'clip'
                  ? `Playing clip ${playerState.index + 1} of ${sermon.clips.length}`
                  : 'Playing from moment'}
            </span>
            <p className={styles.nowPlayingTitle}>
              {playerState.label} <span className={styles.nowPlayingRange}>({playerState.rangeLabel})</span>
            </p>
          </div>
          {playerState.mode !== 'full' ? (
            <button
              type="button"
              className={styles.resetBtn}
              onClick={selectFullSummary}
            >
              Back to full summary
            </button>
          ) : null}
        </div>

        <div className={styles.videoStage}>
          <AnimatePresence mode="wait" custom={playerState.direction}>
            <motion.div
              key={playerKey}
              custom={playerState.direction}
              variants={prefersReducedMotion ? undefined : clipSlideVariants}
              initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
              animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
              exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.26, ease: EASE_OUT }}
              className={styles.videoWrap}
            >
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={`${sermon.title} — ${playerState.label}`}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className={styles.iframe}
                />
              ) : (
                <p className={styles.noVideo}>Video preview unavailable.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.externalLinksRow}>
          <a
            href={sermon.links.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.extLink}
          >
            Watch summary on YouTube ({sermon.channel}) ↗
          </a>
          {sermon.links.fullLiveStreamUrlNotAnalyzed ? (
            <a
              href={sermon.links.fullLiveStreamUrlNotAnalyzed}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.extLinkMuted}
            >
              Full live service on YouTube (unanalyzed reference) ↗
            </a>
          ) : null}
        </div>

        {/* 4 Clickable Timestamped Clip Cards */}
        <div className={styles.clipsBlock}>
          <div className={styles.clipsHeader}>
            <h3 className={styles.sectionMicroHeading}>Timestamped Highlights ({sermon.clips.length})</h3>
            <span className={styles.clipsHint}>Click any clip to jump the player</span>
          </div>

          <ul className={styles.clipsGrid}>
            {sermon.clips.map((clip, idx) => {
              const isSelected = playerState.mode === 'clip' && playerState.index === idx;
              return (
                <li key={clip.title}>
                  <button
                    type="button"
                    className={`${styles.clipCard} ${isSelected ? styles.clipCardActive : ''}`}
                    onClick={() => selectClip(idx)}
                    aria-pressed={isSelected}
                  >
                    <div className={styles.clipCardTop}>
                      <span className={styles.clipTime}>
                        {clip.startTime}–{clip.endTime}
                      </span>
                      <span className={styles.clipDuration}>{clip.duration}</span>
                    </div>
                    <span className={styles.clipTitle}>{clip.title}</span>
                    <span className={styles.clipDesc}>{clip.description}</span>
                    {clip.relevantScriptures.length > 0 ? (
                      <span className={styles.clipRefs}>
                        {clip.relevantScriptures.join(' · ')}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Warm Reading Surface: Central Message, Verified Quotation & Separated Scriptures */}
      <section className={`${styles.readingSurface} paper-surface`} aria-label="Sermon study guide">
        <div className={styles.readingInner}>
          <div className={styles.centralGrid}>
            <div>
              <p className={styles.paperEyebrow}>Central Message</p>
              <p className={styles.centralText}>{sermon.centralMessage}</p>
            </div>
            <div className={styles.lessonBox}>
              <p className={styles.paperEyebrow}>Most Important Lesson</p>
              <p className={styles.lessonText}>{sermon.mostImportantLesson}</p>
            </div>
          </div>

          {showDirectQuote && quote ? (
            <figure className={styles.verifiedQuoteBox}>
              <p className={styles.paperEyebrow}>
                Verified Short Quotation · {quote.timestamp}
              </p>
              <blockquote className={styles.verifiedQuote}>“{quote.text}”</blockquote>
              <figcaption className={styles.quoteAttribution}>
                — {quote.speaker}
              </figcaption>
            </figure>
          ) : null}

          <div className={styles.scriptureColumns}>
            <div>
              <p className={styles.paperEyebrow}>Mentioned in Sermon (NKJV)</p>
              <div className={styles.chipGroup}>
                {sermon.scriptures.explicitlyMentioned.map((ref) => (
                  <span key={ref} className={styles.refChipMentioned}>
                    {ref}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className={styles.paperEyebrow}>Suggested Study Passages (NKJV)</p>
              <div className={styles.chipGroup}>
                {sermon.scriptures.suggestedCrossReferences.map((ref) => (
                  <span key={ref} className={styles.refChipSuggested}>
                    {ref}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className={styles.refsFootnote}>
            References only — open in your authorised NKJV Bible to read full passages in context.
          </p>
        </div>
      </section>

      {/* Collapsible Structured Study Drawers */}
      <div className={styles.panelsStack}>
        {/* 5 Key Takeaways */}
        <div className={styles.drawer}>
          <button
            type="button"
            className={styles.drawerToggle}
            onClick={() => togglePanel('takeaways')}
            aria-expanded={openPanels.takeaways}
          >
            <span>5 Key Takeaways</span>
            <span className={styles.drawerChevron} aria-hidden="true">
              {openPanels.takeaways ? '−' : '+'}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openPanels.takeaways ? (
              <motion.div
                key="takeaways"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className={styles.drawerBodyWrap}
              >
                <ol className={styles.takeawaysList}>
                  {sermon.keyTakeaways.map((item, idx) => (
                    <li key={item.title} className={styles.takeawayItem}>
                      <span className={styles.takeawayNum}>{idx + 1}</span>
                      <div>
                        <p className={styles.takeawayTitle}>{item.title}</p>
                        <p className={styles.takeawaySummary}>{item.summary}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Heart-Touching Moments */}
        <div className={styles.drawer}>
          <button
            type="button"
            className={styles.drawerToggle}
            onClick={() => togglePanel('moments')}
            aria-expanded={openPanels.moments}
          >
            <span>Heart-Touching Moments ({sermon.heartTouchingMoments.length})</span>
            <span className={styles.drawerChevron} aria-hidden="true">
              {openPanels.moments ? '−' : '+'}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openPanels.moments ? (
              <motion.div
                key="moments"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className={styles.drawerBodyWrap}
              >
                <ul className={styles.momentsList}>
                  {sermon.heartTouchingMoments.map((moment, idx) => (
                    <li key={moment.title} className={styles.momentItem}>
                      <div className={styles.momentTop}>
                        <p className={styles.momentTitle}>{moment.title}</p>
                        <button
                          type="button"
                          className={styles.timestampJumpBtn}
                          onClick={() => selectMomentTimestamp(idx)}
                        >
                          Jump to {moment.startTime}
                        </button>
                      </div>
                      <p className={styles.momentSummary}>{moment.summary}</p>
                      <p className={styles.momentQuestion}>
                        Reflect: {moment.reflectionQuestion}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Practical Application & Reflection Questions */}
        <div className={styles.drawer}>
          <button
            type="button"
            className={styles.drawerToggle}
            onClick={() => togglePanel('application')}
            aria-expanded={openPanels.application}
          >
            <span>Practical Application &amp; Reflection Prompts</span>
            <span className={styles.drawerChevron} aria-hidden="true">
              {openPanels.application ? '−' : '+'}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openPanels.application ? (
              <motion.div
                key="application"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className={styles.drawerBodyWrap}
              >
                <div className={styles.applicationBox}>
                  <p className={styles.applicationText}>{sermon.practicalApplication}</p>
                  {sermon.reflectionQuestions.length > 0 ? (
                    <div className={styles.questionsWrap}>
                      <p className={styles.sectionMicroHeading}>Reflection Questions</p>
                      <ul className={styles.questionsList}>
                        {sermon.reflectionQuestions.map((q) => (
                          <li key={q}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Original Closing Prayer */}
        <div className={styles.drawer}>
          <button
            type="button"
            className={styles.drawerToggle}
            onClick={() => togglePanel('prayer')}
            aria-expanded={openPanels.prayer}
          >
            <span>Original Closing Prayer</span>
            <span className={styles.drawerChevron} aria-hidden="true">
              {openPanels.prayer ? '−' : '+'}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openPanels.prayer ? (
              <motion.div
                key="prayer"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className={styles.drawerBodyWrap}
              >
                <div className={styles.prayerBox}>
                  <p className={styles.prayerText}>{sermon.closingPrayer.text}</p>
                  <p className={styles.prayerNote}>{sermon.closingPrayer.attributionNote}</p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Biblical Balance & Context Notes */}
        {sermon.theologicalReviewNotes.length > 0 ? (
          <div className={`${styles.drawer} ${styles.balanceDrawer}`}>
            <button
              type="button"
              className={styles.drawerToggle}
              onClick={() => togglePanel('balance')}
              aria-expanded={openPanels.balance}
            >
              <span>Biblical Balance &amp; Context Notes</span>
              <span className={styles.drawerChevron} aria-hidden="true">
                {openPanels.balance ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {openPanels.balance ? (
                <motion.div
                  key="balance"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className={styles.drawerBodyWrap}
                >
                  <ul className={styles.balanceList}>
                    {sermon.theologicalReviewNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ) : null}
      </div>

      {/* Stored safely in localStorage via existing contentReflections */}
      <PersonalReflectionPanel
        parentId={`sermon:${sermon.id}`}
        parentType="sermon"
        parentTitle={sermon.title}
        heading="Personal Reflection · Sermon"
        tone="dark"
      />
    </article>
  );
}

export function SermonLibraryPage() {
  const { state } = useAppData();
  const [speakerFilter, setSpeakerFilter] = useState<SpeakerFilter>('all');
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    for (const sermon of VERIFIED_SERMONS) {
      for (const cat of sermon.categories) {
        if (cat !== 'Guest Speaker') {
          set.add(cat);
        }
      }
    }
    return ['All', ...Array.from(set)];
  }, []);

  const filteredVerified = useMemo(() => {
    return VERIFIED_SERMONS.filter((sermon) => {
      if (speakerFilter === 'apostle' && !sermon.speaker.isApostleAnkitSajwan) {
        return false;
      }
      if (speakerFilter === 'guest' && !sermon.speaker.isGuestSpeaker) {
        return false;
      }
      if (topicFilter !== 'All' && !sermon.categories.includes(topicFilter)) {
        return false;
      }
      return true;
    });
  }, [speakerFilter, topicFilter]);

  const publishedUserSermons = state.sermons.filter((s) => s.status !== 'archived');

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
          eyebrow={`${VERIFIED_SERMONS_LIBRARY.libraryMetadata.primaryMinistry} · Curated Study Library`}
          title="Word & Study Notes"
          description="Four verified sermon summaries from ASM Word Summary with strict speaker attribution, interactive timestamped clips, separated NKJV Scripture references, biblical balance notes, and space for your personal reflections."
          accent="gold"
        />

        {/* Speaker Filter Tabs */}
        <div className={styles.filterGroup}>
          <div className={styles.filters} role="tablist" aria-label="Filter sermons by speaker">
            {(
              [
                { id: 'all', label: `All (${VERIFIED_SERMONS.length})` },
                { id: 'apostle', label: 'Apostle Ankit Sajwan' },
                { id: 'guest', label: 'Guest Speakers' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={speakerFilter === tab.id}
                className={`${styles.filterPill} ${speakerFilter === tab.id ? styles.filterActive : ''}`}
                onClick={() => setSpeakerFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.topicFilters} role="group" aria-label="Filter sermons by topic">
            {allTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                className={`${styles.topicPill} ${topicFilter === topic ? styles.topicActive : ''}`}
                onClick={() => setTopicFilter(topic)}
                aria-pressed={topicFilter === topic}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Editorial Note */}
        <p className={styles.catalogMetaNote}>
          Source channel: {VERIFIED_SERMONS_LIBRARY.libraryMetadata.sourceChannel} · Curated read-only catalog ({VERIFIED_SERMONS_LIBRARY.libraryMetadata.lastUpdated}). Direct quotations are shown only where verified; closing prayers are original devotionals.
        </p>

        {filteredVerified.length === 0 ? (
          <section className={`${styles.emptyState} liquid-glass`} aria-live="polite">
            <span className={styles.emptyIcon} aria-hidden="true">
              <RouteIcon routeId="sermons" size={26} />
            </span>
            <p className={styles.emptyEyebrow}>No matching messages</p>
            <h2 className={styles.emptyTitle}>Try widening the speaker or topic filter</h2>
            <p className={styles.emptyBody}>
              No curated sermon matches both the current speaker tab and topic pill. Reset to view all four verified summaries.
            </p>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => {
                setSpeakerFilter('all');
                setTopicFilter('All');
              }}
            >
              Show all sermons
            </button>
          </section>
        ) : (
          <div className={styles.sermonList}>
            {filteredVerified.map((sermon) => (
              <VerifiedSermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>
        )}

        {/* Future admin/user saved records remain preserved separately without polluting catalog */}
        {publishedUserSermons.length > 0 ? (
          <section className={styles.legacySection} aria-labelledby="saved-sermons-heading">
            <h2 id="saved-sermons-heading" className={styles.legacyHeading}>
              Additional Published Recordings
            </h2>
            <ul className={styles.sermonList}>
              {publishedUserSermons.map((record) => {
                const embedUrl = buildYouTubeEmbedUrl(record.url, record.startTime, record.endTime);
                const revealed = revealedIds.includes(record.id);

                return (
                  <li key={record.id} className={`${styles.sermonCard} liquid-glass`}>
                    <div>
                      <p className={styles.metaText}>
                        {VIDEO_TYPE_LABELS[record.videoType]} · {record.speaker}
                        {record.dateLabel ? ` · ${record.dateLabel}` : ''}
                      </p>
                      <h3 className={styles.sermonTitle}>{record.title}</h3>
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
                      <div className={styles.chipGroup}>
                        {record.bibleReferences.map((ref) => (
                          <span key={ref} className={styles.refChipMentioned}>
                            {ref} (NKJV)
                          </span>
                        ))}
                      </div>
                    ) : null}

                    {record.hiddenTeachingStatement ? (
                      <div className={styles.hiddenWrap}>
                        <button
                          type="button"
                          className={styles.resetBtn}
                          onClick={() => toggleReveal(record.id)}
                          aria-expanded={revealed}
                        >
                          {revealed ? 'Hide teaching statement' : 'Reveal teaching statement'}
                        </button>
                        {revealed ? (
                          <p className={styles.hiddenText}>{record.hiddenTeachingStatement}</p>
                        ) : null}
                      </div>
                    ) : null}

                    {record.personalNotes ? (
                      <p className={styles.sermonShortDesc}>{record.personalNotes}</p>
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
          </section>
        ) : null}
      </div>
    </main>
  );
}
