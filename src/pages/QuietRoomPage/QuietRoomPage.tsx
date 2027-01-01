import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { MusicIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { PersonalReflectionPanel } from '../../components/PersonalReflectionPanel/PersonalReflectionPanel';
import { StarGlyph } from '../../components/StarGlyph/StarGlyph';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { useAppData } from '../../context/AppDataContext';
import { useAudioController } from '../../context/AudioControllerContext';
import { QUIET_ROOM_DEVOTIONALS } from '../../data/quietRoomData';
import { createId, getTodayIso } from '../../utils/storage';
import styles from './QuietRoomPage.module.css';

const BREATH_PHASES = [
  { label: 'Breathe in slowly', seconds: 4, scale: 1.18 },
  { label: 'Rest quietly', seconds: 4, scale: 1.18 },
  { label: 'Release softly', seconds: 6, scale: 0.88 },
] as const;

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function QuietRoomPage() {
  const { state, unlockSurprise, saveJournalEntry } = useAppData();
  const { isAmbientOn, toggleAmbientTone } = useAudioController();
  const prefersReducedMotion = useReducedMotion();

  const [selectedDevId, setSelectedDevId] = useState<string>(QUIET_ROOM_DEVOTIONALS[0]!.id);
  const [reflectionDraft, setReflectionDraft] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Optional quiet reflection timer
  const [timerSec, setTimerSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Gentle breathing circle
  const [breathingActive, setBreathingActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);

  // 3-tap closing sunflower blessing
  const [taps, setTaps] = useState(state.surpriseUnlocked ? 3 : 0);

  const activeDev =
    QUIET_ROOM_DEVOTIONALS.find((d) => d.id === selectedDevId) ?? QUIET_ROOM_DEVOTIONALS[0]!;

  useEffect(() => {
    if (!breathingActive || prefersReducedMotion) {
      return undefined;
    }
    const current = BREATH_PHASES[phaseIdx]!;
    const timer = window.setTimeout(() => {
      setPhaseIdx((prev) => (prev + 1) % BREATH_PHASES.length);
    }, current.seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [breathingActive, phaseIdx, prefersReducedMotion]);

  useEffect(() => {
    if (!timerRunning || timerSec <= 0) {
      return undefined;
    }
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerSec]);

  const currentPhase = BREATH_PHASES[phaseIdx]!;
  const surpriseOpen = state.surpriseUnlocked || taps >= 3;

  const handleSurpriseTap = () => {
    const next = taps + 1;
    setTaps(next);
    if (next >= 3 && !state.surpriseUnlocked) {
      unlockSurprise();
    }
  };

  const handleSaveToJournal = () => {
    const clean = reflectionDraft.trim();
    if (!clean) {
      return;
    }
    saveJournalEntry({
      id: createId('jr'),
      kind: 'gratitude',
      title: `Quiet Room · ${activeDev.topic}`,
      content: `Prompt: ${activeDev.journalPrompt}\n\n${clean}`,
      dateIso: getTodayIso(),
      tags: ['Quiet Room', activeDev.scriptureReference],
      mood: 'Still',
      isPrivateVeil: state.settings.journalVeilDefault,
    });
    setReflectionDraft('');
    setSavedNotice('Saved gently to your Gratitude Journal.');
    window.setTimeout(() => setSavedNotice(null), 3200);
  };

  const startTimerMinutes = (minutes: number) => {
    setTimerSec(minutes * 60);
    setTimerRunning(true);
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="lavender" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Be Still & Know"
          title="The Quiet Room"
          description="Unhurried devotional experiences on warm paper, paired with an optional quiet timer, breathing guide, and soft sanctuary tone."
          accent="lavender"
          action={
            <button
              type="button"
              className={`${styles.toneBtn} ${isAmbientOn ? styles.toneBtnOn : ''}`}
              onClick={toggleAmbientTone}
              aria-pressed={isAmbientOn}
            >
              <MusicIcon size={15} />
              {isAmbientOn ? 'Silence Tone' : 'Soft Sanctuary Tone'}
            </button>
          }
        />

        {/* 12 Full Devotional Experiences */}
        <section className={styles.devotionalSection} aria-label="Quiet Room devotionals">
          <aside className={`${styles.topicShelf} liquid-glass`} aria-label="Devotional topics">
            <ul className={styles.topicList}>
              {QUIET_ROOM_DEVOTIONALS.map((item) => {
                const isActive = item.id === activeDev.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`${styles.topicBtn} ${isActive ? styles.topicActive : ''}`}
                      onClick={() => {
                        setSelectedDevId(item.id);
                        setSavedNotice(null);
                      }}
                      aria-pressed={isActive}
                    >
                      <span className={styles.topicName}>{item.topic}</span>
                      <span className={styles.topicRef}>{item.scriptureReference}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeDev.id}
              className={`${styles.devPaper} paper-surface`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
            >
              <div className={styles.devInner}>
                <div className={styles.devHead}>
                  <p className={styles.devEyebrow}>Quiet Devotional</p>
                  <SunflowerGlyph size={20} />
                </div>

                <h2 className={styles.devTitle}>{activeDev.topic}</h2>

                <div className={styles.scriptureBox}>
                  <p className={styles.scriptureRef}>{activeDev.scriptureReference}</p>
                  <p className={styles.scriptureContext}>{activeDev.scriptureContext}</p>
                </div>

                <div>
                  <h3 className={styles.devLabel}>Reflection</h3>
                  <p className={styles.devProse}>{activeDev.reflection}</p>
                </div>

                <div className={styles.prayerBox}>
                  <h3 className={styles.devLabel}>Prayer</h3>
                  <p className={styles.devPrayer}>{activeDev.prayer}</p>
                </div>

                <div className={styles.appBox}>
                  <h3 className={styles.devLabel}>Gentle Practice</h3>
                  <p className={styles.devProse}>{activeDev.application}</p>
                </div>

                <div className={styles.journalBox}>
                  <label htmlFor="qr-journal-input" className={styles.devLabel}>
                    Journal Prompt: {activeDev.journalPrompt}
                  </label>
                  <textarea
                    id="qr-journal-input"
                    rows={3}
                    value={reflectionDraft}
                    onChange={(e) => setReflectionDraft(e.target.value)}
                    placeholder="Write a quiet sentence or two…"
                    className={styles.journalInput}
                  />
                  <div className={styles.journalRow}>
                    <button
                      type="button"
                      className={styles.saveJournalBtn}
                      onClick={handleSaveToJournal}
                    >
                      Save to Gratitude Journal
                    </button>
                    {savedNotice ? (
                      <span className={styles.savedNote} role="status">
                        {savedNotice}
                      </span>
                    ) : null}
                  </div>
                </div>

                <PersonalReflectionPanel
                  parentId={`quiet:${activeDev.id}`}
                  parentType="quiet-devotional"
                  parentTitle={activeDev.topic}
                  heading="Personal Reflection · Quiet Room Devotional"
                  tone="paper"
                />
              </div>
            </motion.article>
          </AnimatePresence>
        </section>

        {/* Quiet Reflection Timer + Breathing Guide + Closing Surprise */}
        <div className={styles.grid}>
          <section className={`${styles.breathePanel} liquid-glass`} aria-label="Quiet pause and timer">
            <div className={styles.orbWrap}>
              <motion.div
                className={styles.orbOuter}
                animate={
                  breathingActive && !prefersReducedMotion
                    ? { scale: currentPhase.scale, opacity: 0.9 }
                    : { scale: 1, opacity: 0.55 }
                }
                transition={{ duration: currentPhase.seconds * 0.92, ease: 'easeInOut' }}
                aria-hidden="true"
              />
              <div className={styles.orbCore}>
                <StarGlyph size={26} />
              </div>
            </div>

            <p className={styles.phaseLabel} aria-live="polite">
              {breathingActive ? currentPhase.label : 'Optional Quiet Timer & Breath'}
            </p>
            {timerSec > 0 ? (
              <p className={styles.timerReadout} aria-live="off">
                {formatTimer(timerSec)}
              </p>
            ) : (
              <p className={styles.phaseSub}>
                Choose a short silent pause or start the gentle 4–4–6 breathing rhythm.
              </p>
            )}

            <div className={styles.timerBtns}>
              {[2, 5, 10].map((m) => (
                <button
                  key={m}
                  type="button"
                  className={styles.presetBtn}
                  onClick={() => startTimerMinutes(m)}
                >
                  {m} min
                </button>
              ))}
              {timerSec > 0 ? (
                <button
                  type="button"
                  className={styles.presetBtn}
                  onClick={() => setTimerRunning((prev) => !prev)}
                >
                  {timerRunning ? 'Pause' : 'Resume'}
                </button>
              ) : null}
            </div>

            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => {
                setBreathingActive((prev) => !prev);
                setPhaseIdx(0);
              }}
            >
              {breathingActive ? 'Pause Breathing Guide' : 'Begin Quiet Breath'}
            </button>
          </section>

          <section className={`${styles.surprisePanel} liquid-glass`} aria-label="Final surprise">
            <p className={styles.eyebrow}>Hidden Closing Note</p>
            <h2 className={styles.surpriseTitle}>
              {surpriseOpen ? 'A Small Blessing for You' : 'Three quiet taps to open'}
            </h2>

            {!surpriseOpen ? (
              <div className={styles.tapArea}>
                <button
                  type="button"
                  className={styles.sealBtn}
                  onClick={handleSurpriseTap}
                  aria-label={`Tap to reveal final surprise (${taps} of 3)`}
                >
                  <SunflowerGlyph size={44} />
                </button>
                <p className={styles.tapProgress}>
                  {taps === 0
                    ? 'Tap the sunflower three times gently…'
                    : `${taps} of 3 — almost open`}
                </p>
              </div>
            ) : (
              <AnimatePresence>
                <motion.article
                  key="final-blessing"
                  className={`${styles.blessingCard} paper-surface`}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  <div className={styles.blessingInner}>
                    <SunflowerGlyph size={50} />
                    <h3 className={styles.blessingHeading}>
                      Happy New Year, {state.settings.recipientName || 'Smarty'}
                    </h3>
                    <p className={styles.blessingText}>
                      As you step into 2027, may you never forget how deeply valued your presence is, how gently grace meets you on hard days, and how securely you are loved in Christ.
                    </p>
                    <p className={styles.blessingRef}>
                      Numbers 6:24–26 · Read this blessing in your preferred translation whenever you need light.
                    </p>
                  </div>
                </motion.article>
              </AnimatePresence>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
