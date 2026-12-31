import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { FRIENDSHIP_MAIN_LETTER, FRIENDSHIP_SMALL_NOTES } from '../../data/friendshipData';
import styles from './FriendshipPage.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function FriendshipPage() {
  const prefersReducedMotion = useReducedMotion();
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="rose" />

      <div className={styles.container}>
        <PageHeader
          eyebrow={FRIENDSHIP_MAIN_LETTER.eyebrow}
          title={FRIENDSHIP_MAIN_LETTER.title}
          description="Honest appreciation for our friendship — natural, grateful, warm, and always wishing the very best for your life and future."
          accent="rose"
        />

        <motion.article
          className={`${styles.paper} paper-surface`}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          <div className={styles.paperInner}>
            <div className={styles.letterTop}>
              <p className={styles.salutation}>{FRIENDSHIP_MAIN_LETTER.salutation}</p>
              <SunflowerGlyph size={24} />
            </div>

            {FRIENDSHIP_MAIN_LETTER.paragraphs.map((para, i) => (
              <p key={i} className={styles.paragraph}>
                {para}
              </p>
            ))}

            <p className={styles.signOff}>{FRIENDSHIP_MAIN_LETTER.signOff}</p>
          </div>
        </motion.article>

        <section className={styles.notesSection} aria-labelledby="small-notes-heading">
          <h2 id="small-notes-heading" className={styles.notesHeading}>
            Small notes you can open anytime
          </h2>

          <ul className={styles.notesGrid}>
            {FRIENDSHIP_SMALL_NOTES.map((note) => {
              const isOpen = openNoteId === note.id;
              return (
                <li key={note.id}>
                  <button
                    type="button"
                    className={`${styles.noteCard} ${isOpen ? styles.noteCardOpen : ''}`}
                    onClick={() => setOpenNoteId(isOpen ? null : note.id)}
                    aria-expanded={isOpen}
                  >
                    <span className={styles.noteTag}>{note.tag}</span>
                    <span className={styles.noteTitle}>{note.title}</span>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.span
                          key="body"
                          className={styles.noteBody}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {note.body}
                        </motion.span>
                      ) : (
                        <span className={styles.tapHint}>Tap to open</span>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
