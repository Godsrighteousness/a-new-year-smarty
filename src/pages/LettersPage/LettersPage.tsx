import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { EditIcon, HeartIcon, PlusIcon, TrashIcon, UploadIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { useAppData } from '../../context/AppDataContext';
import type { LetterRecord } from '../../types/sanctuary';
import { createId, getTodayIso } from '../../utils/storage';
import styles from './LettersPage.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const letterSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 22 : -22,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -22 : 22,
  }),
};

export function LettersPage() {
  const { state, saveLetter, deleteLetter, moveLetter, toggleFavoriteLetter } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(state.letters[0]?.id ?? null);
  const [letterDirection, setLetterDirection] = useState(1);
  const [editing, setEditing] = useState<LetterRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const selected = state.letters.find((item) => item.id === selectedId) ?? state.letters[0] ?? null;

  const startNewLetter = () => {
    setUploadError(null);
    setEditing({
      id: createId('letter'),
      title: '',
      occasion: 'Appreciation',
      dateLabel: getTodayIso(),
      salutation: `Dear ${state.settings.recipientName || 'Smarty'},`,
      body: '',
      signOff: 'With gratitude,',
      photoDataUrl: null,
      photoCaption: '',
      isEditableTemplate: false,
      updatedAt: getTodayIso(),
    });
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !editing) {
      return;
    }
    if (file.size > 1_200_000) {
      setUploadError('Please select a smaller image (under 1.2 MB) so local browser storage stays healthy.');
      event.target.value = '';
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditing((prev) => (prev ? { ...prev, photoDataUrl: reader.result as string } : prev));
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing || !editing.title.trim()) {
      return;
    }
    const clean: Omit<LetterRecord, 'updatedAt'> = {
      id: editing.id,
      title: editing.title.trim(),
      occasion: editing.occasion.trim() || 'Appreciation',
      dateLabel: editing.dateLabel.trim() || getTodayIso(),
      salutation: editing.salutation.trim() || `Dear ${state.settings.recipientName || 'Smarty'},`,
      body: editing.body,
      signOff: editing.signOff.trim(),
      photoDataUrl: editing.photoDataUrl,
      photoCaption: editing.photoCaption.trim(),
      isEditableTemplate: false,
    };
    saveLetter(clean);
    setSelectedId(clean.id);
    setEditing(null);
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="rose" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Appreciation Letters & Photo Memories"
          title="Kept on Warm Paper"
          description="Curated appreciation letters and twelve monthly letters for 2027 are already tucked inside — and you can add your own notes, favourite the ones you love, or attach personal photo memories anytime."
          accent="rose"
          action={
            <button type="button" className={styles.primaryBtn} onClick={startNewLetter}>
              <PlusIcon size={16} />
              New Letter
            </button>
          }
        />

        <div className={styles.layout}>
          {/* Envelope shelf */}
          <aside className={styles.shelf} aria-label="Saved letters">
            {state.letters.length === 0 ? (
              <p className={styles.emptyShelf}>No letters yet. Write your first note above.</p>
            ) : (
              <ul className={styles.envelopeList}>
                {state.letters.map((letter, idx) => {
                  const isActive = selected?.id === letter.id && !editing;
                  const currentIdx = state.letters.findIndex((item) => item.id === selected?.id);
                  return (
                    <li key={letter.id}>
                      <button
                        type="button"
                        className={`${styles.envelopeBtn} ${isActive ? styles.envelopeActive : ''}`}
                        onClick={() => {
                          setLetterDirection(idx >= currentIdx ? 1 : -1);
                          setEditing(null);
                          setConfirmDeleteId(null);
                          setSelectedId(letter.id);
                        }}
                      >
                        <span className={styles.envelopeMeta}>
                          {letter.occasion} · {letter.dateLabel}
                        </span>
                        <span className={styles.envelopeTitle}>{letter.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>

          {/* Warm paper reader or editor */}
          <section className={styles.stage} aria-live="polite" style={{ overflow: 'hidden' }}>
            <AnimatePresence mode="wait" custom={letterDirection}>
              {editing ? (
                <motion.form
                  key="letter-editor"
                  className={styles.editorCard}
                  onSubmit={handleSave}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                >
                  <h2 className={styles.editorTitle}>Compose Letter</h2>

                  <div className={styles.formGrid}>
                    <label className={styles.field}>
                      <span>Letter title</span>
                      <input
                        type="text"
                        required
                        value={editing.title}
                        onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                        placeholder="e.g. Thankful for your friendship…"
                      />
                    </label>
                    <label className={styles.field}>
                      <span>Occasion</span>
                      <input
                        type="text"
                        value={editing.occasion}
                        onChange={(e) => setEditing({ ...editing, occasion: e.target.value })}
                        placeholder="New Year, Birthday, Quiet Day…"
                      />
                    </label>
                  </div>

                  <div className={styles.formGrid}>
                    <label className={styles.field}>
                      <span>Salutation</span>
                      <input
                        type="text"
                        value={editing.salutation}
                        onChange={(e) => setEditing({ ...editing, salutation: e.target.value })}
                      />
                    </label>
                    <label className={styles.field}>
                      <span>Date label</span>
                      <input
                        type="text"
                        value={editing.dateLabel}
                        onChange={(e) => setEditing({ ...editing, dateLabel: e.target.value })}
                      />
                    </label>
                  </div>

                  <label className={styles.field}>
                    <span>Letter body</span>
                    <textarea
                      rows={8}
                      value={editing.body}
                      onChange={(e) => setEditing({ ...editing, body: e.target.value })}
                      placeholder="Write your heartfelt message here…"
                    />
                  </label>

                  <label className={styles.field}>
                    <span>Sign-off</span>
                    <input
                      type="text"
                      value={editing.signOff}
                      onChange={(e) => setEditing({ ...editing, signOff: e.target.value })}
                    />
                  </label>

                  <div className={styles.photoUploadBox}>
                    <div className={styles.photoControls}>
                      <button
                        type="button"
                        className={styles.secondaryBtn}
                        onClick={() => photoInputRef.current?.click()}
                      >
                        <UploadIcon size={15} />
                        {editing.photoDataUrl ? 'Replace Photo Memory' : 'Attach Photo Memory'}
                      </button>
                      {editing.photoDataUrl ? (
                        <button
                          type="button"
                          className={styles.ghostDangerBtn}
                          onClick={() => setEditing({ ...editing, photoDataUrl: null, photoCaption: '' })}
                        >
                          Remove Photo
                        </button>
                      ) : null}
                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </div>
                    {uploadError ? <p className={styles.errorText}>{uploadError}</p> : null}
                    {editing.photoDataUrl ? (
                      <div className={styles.previewWrap}>
                        <img
                          src={editing.photoDataUrl}
                          alt={editing.photoCaption || 'Attached memory preview'}
                          width={320}
                          height={220}
                          className={styles.previewImg}
                        />
                        <input
                          type="text"
                          value={editing.photoCaption}
                          onChange={(e) => setEditing({ ...editing, photoCaption: e.target.value })}
                          placeholder="Optional memory caption…"
                          className={styles.captionInput}
                        />
                      </div>
                    ) : null}
                  </div>

                  <div className={styles.editorActions}>
                    <button type="submit" className={styles.primaryBtn}>
                      Save Letter
                    </button>
                    <button type="button" className={styles.secondaryBtn} onClick={() => setEditing(null)}>
                      Cancel
                    </button>
                  </div>
                </motion.form>
              ) : selected ? (
                <motion.article
                  key={selected.id}
                  custom={letterDirection}
                  variants={prefersReducedMotion ? undefined : letterSlideVariants}
                  className={`${styles.paper} paper-surface`}
                  initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
                  animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                  exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                  transition={{ duration: prefersReducedMotion ? 0.14 : 0.28, ease: EASE_OUT }}
                >
                  <div className={styles.paperInner}>
                    <div className={styles.paperTop}>
                      <div>
                        <p className={styles.paperOccasion}>
                          {selected.occasion} · {selected.dateLabel}
                        </p>
                        <h2 className={styles.paperTitle}>{selected.title}</h2>
                      </div>
                      <div className={styles.paperTools}>
                        <button
                          type="button"
                          className={styles.paperIconBtn}
                          onClick={() => toggleFavoriteLetter(selected.id)}
                          aria-label="Toggle favorite letter"
                          aria-pressed={state.favoriteLetterIds.includes(selected.id)}
                        >
                          <HeartIcon size={15} filled={state.favoriteLetterIds.includes(selected.id)} />
                        </button>
                        <button
                          type="button"
                          className={styles.paperIconBtn}
                          onClick={() => moveLetter(selected.id, -1)}
                          aria-label="Move letter earlier"
                          title="Move up"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className={styles.paperIconBtn}
                          onClick={() => moveLetter(selected.id, 1)}
                          aria-label="Move letter later"
                          title="Move down"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className={styles.paperIconBtn}
                          onClick={() => setEditing(selected)}
                          aria-label="Edit letter"
                        >
                          <EditIcon size={15} />
                        </button>
                        <button
                          type="button"
                          className={styles.paperIconBtn}
                          onClick={() =>
                            setConfirmDeleteId(confirmDeleteId === selected.id ? null : selected.id)
                          }
                          aria-label="Delete letter"
                          aria-expanded={confirmDeleteId === selected.id}
                        >
                          <TrashIcon size={15} />
                        </button>
                      </div>
                    </div>

                    {confirmDeleteId === selected.id ? (
                      <div className={styles.confirmDelete} role="alert">
                        <span>Delete this letter?</span>
                        <button
                          type="button"
                          className={styles.confirmDeleteBtn}
                          onClick={() => {
                            deleteLetter(selected.id);
                            setConfirmDeleteId(null);
                            setSelectedId(null);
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

                    {selected.isEditableTemplate ? (
                      <p className={styles.templateNote}>
                        Editable letter slot — click the pencil icon to add your own message and photo.
                      </p>
                    ) : null}

                    {selected.photoDataUrl ? (
                      <figure className={styles.memoryFrame}>
                        <img
                          src={selected.photoDataUrl}
                          alt={selected.photoCaption || selected.title}
                          width={540}
                          height={360}
                          className={styles.memoryImg}
                        />
                        {selected.photoCaption ? (
                          <figcaption className={styles.memoryCaption}>{selected.photoCaption}</figcaption>
                        ) : null}
                      </figure>
                    ) : null}

                    <p className={styles.salutation}>{selected.salutation}</p>
                    <p className={styles.bodyText}>{selected.body}</p>
                    <div className={styles.signOffDivider} aria-hidden="true">
                      <span className={styles.signOffRule} />
                      <SunflowerGlyph size={18} />
                      <span className={styles.signOffRule} />
                    </div>
                    <div className={styles.signOffRow}>
                      <div className={styles.signOffBlock}>
                        {selected.signOff.split('\n').map((line, i, arr) => (
                          <p
                            key={i}
                            className={
                              i === arr.length - 1 && arr.length > 1
                                ? styles.signOffName
                                : styles.signOff
                            }
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ) : (
                <motion.div
                  key="letters-empty"
                  className={styles.emptyCard}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p>Select a letter or compose a new note to open it on warm paper.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </div>
    </main>
  );
}
