import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { useAppData } from '../../context/AppDataContext';
import { DECLARATION_CHAPTERS } from '../../data/declarationsData';
import styles from './DeclarationsPage.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function DeclarationsPage() {
  const { state, saveDeclarationTeaching, saveDeclarationReflection } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(DECLARATION_CHAPTERS[0]!.id);
  const active =
    DECLARATION_CHAPTERS.find((c) => c.id === selectedId) ?? DECLARATION_CHAPTERS[0]!;

  const teachingLine = state.declarationTeachings[active.id] ?? active.apostleTeachingPlaceholder;
  const reflectionText = state.declarationReflections[active.id] ?? '';

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="gold" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Declaration Book"
          title="Agreeing With What God Has Spoken"
          description="Eight-part chapters renewing our minds in Scripture — never magical formulas or guarantees of health, wealth, or effortless outcomes."
          accent="gold"
        />

        <div className={styles.layout}>
          <nav className={`${styles.chapters} liquid-glass`} aria-label="Declaration chapters">
            <ul className={styles.list}>
              {DECLARATION_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === active.id;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      className={`${styles.chapterBtn} ${isActive ? styles.chapterActive : ''}`}
                      onClick={() => setSelectedId(chapter.id)}
                      aria-pressed={isActive}
                    >
                      <span className={styles.chapterTitle}>{chapter.chapterTitle}</span>
                      <span className={styles.chapterRef}>{chapter.scriptureReference}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <AnimatePresence mode="wait">
            <motion.article
              key={active.id}
              className={`${styles.paper} paper-surface`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
            >
              <div className={styles.paperInner}>
                <div className={styles.topRow}>
                  <p className={styles.eyebrow}>{active.chapterTitle}</p>
                  <SunflowerGlyph size={20} />
                </div>

                {/* 1. Apostle Ji teaching/declaration line — editable verified slot */}
                <div className={styles.teachingSlot}>
                  <label htmlFor={`teaching-${active.id}`} className={styles.label}>
                    1. Apostle Ji’s Teaching / Declaration Line (Editable Verified Slot)
                  </label>
                  <input
                    id={`teaching-${active.id}`}
                    type="text"
                    value={teachingLine}
                    onChange={(e) => saveDeclarationTeaching(active.id, e.target.value)}
                    placeholder="Paste confirmed direct quotation here only once verified…"
                    className={styles.slotInput}
                  />
                  <small className={styles.slotHint}>{active.apostleTeachingNote}</small>
                </div>

                {/* 2. Scripture */}
                <div className={styles.scriptureBox}>
                  <p className={styles.label}>2. Scripture</p>
                  <p className={styles.ref}>{active.scriptureReference}</p>
                  <p className={styles.transNote}>{active.scriptureTranslationNote}</p>
                </div>

                {/* 3. Context & meaning */}
                <div className={styles.block}>
                  <h2 className={styles.label}>3. Context & Meaning</h2>
                  <p className={styles.text}>{active.contextExplanation}</p>
                </div>

                {/* 4. Why we declare this */}
                <div className={styles.whyBox}>
                  <h2 className={styles.label}>4. Why We Declare This</h2>
                  <p className={styles.text}>{active.whyWeDeclare}</p>
                </div>

                {/* 5. Personal declaration */}
                <div className={styles.block}>
                  <h2 className={styles.label}>5. Personal Declaration</h2>
                  <p className={styles.declaration}>“{active.personalDeclaration}”</p>
                </div>

                {/* 6. Prayer */}
                <div className={styles.prayerBox}>
                  <h2 className={styles.label}>6. Prayer</h2>
                  <p className={styles.prayer}>{active.openingPrayer}</p>
                </div>

                {/* 7. Personal reflection */}
                <div className={styles.block}>
                  <label htmlFor={`refl-${active.id}`} className={styles.label}>
                    7. Personal Reflection — {active.reflectionQuestion}
                  </label>
                  <textarea
                    id={`refl-${active.id}`}
                    rows={3}
                    value={reflectionText}
                    onChange={(e) => saveDeclarationReflection(active.id, e.target.value)}
                    placeholder="Write your reflection here…"
                    className={styles.slotTextarea}
                  />
                </div>

                {/* 8. Personal line from me to her */}
                <div className={styles.personalBox}>
                  <p className={styles.personalLabel}>8. A personal note for you</p>
                  <p className={styles.personalText}>{active.personalNote}</p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
