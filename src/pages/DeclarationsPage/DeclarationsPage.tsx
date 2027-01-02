import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { PersonalReflectionPanel } from '../../components/PersonalReflectionPanel/PersonalReflectionPanel';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import {
  DECLARATION_BOOK_HEADER,
  DECLARATION_CHAPTERS,
  PROMISES_OF_GOD_INTRO,
  PROMISES_OF_GOD_LIBRARY,
} from '../../data/declarationsData';
import styles from './DeclarationsPage.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PROMISES_TAB_ID = 'promises-of-god-library';

const slideVariants = {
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

export function DeclarationsPage() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(DECLARATION_CHAPTERS[0]!.id);
  const [declarationIdx, setDeclarationIdx] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [viewAllDeclarations, setViewAllDeclarations] = useState(false);

  const isPromisesView = selectedId === PROMISES_TAB_ID;
  const active =
    DECLARATION_CHAPTERS.find((c) => c.id === selectedId) ?? DECLARATION_CHAPTERS[0]!;

  const selectChapter = (chapterId: string) => {
    setSelectedId(chapterId);
    setDeclarationIdx(0);
    setSlideDirection(1);
    setViewAllDeclarations(false);
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="gold" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Declaration Book · NKJV"
          title={DECLARATION_BOOK_HEADER.heading}
          description={DECLARATION_BOOK_HEADER.statement}
          accent="gold"
        />

        <div className={styles.layout}>
          {/* Left rail: 7 declaration sections + separate 8th Promises of God library */}
          <nav className={`${styles.chapters} liquid-glass`} aria-label="Declaration sections and Scripture library">
            <p className={styles.railLabel}>Seven Declaration Sections</p>
            <ul className={styles.list}>
              {DECLARATION_CHAPTERS.map((chapter) => {
                const isActive = !isPromisesView && chapter.id === active.id;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      className={`${styles.chapterBtn} ${isActive ? styles.chapterActive : ''}`}
                      onClick={() => selectChapter(chapter.id)}
                      aria-pressed={isActive}
                    >
                      <span className={styles.chapterTitle}>
                        {chapter.chapterNumber}. {chapter.chapterTitle}
                      </span>
                      <span className={styles.chapterRef}>
                        {chapter.scriptureReference} ({chapter.translation})
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className={styles.railDivider} />
            <p className={styles.railLabel}>Scripture Reading Library</p>
            <button
              type="button"
              className={`${styles.chapterBtn} ${styles.promisesBtn} ${isPromisesView ? styles.promisesActive : ''}`}
              onClick={() => selectChapter(PROMISES_TAB_ID)}
              aria-pressed={isPromisesView}
            >
              <span className={styles.chapterTitle}>VIII. Promises of God</span>
              <span className={styles.chapterRef}>
                Universal &amp; contextual NKJV references
              </span>
            </button>
          </nav>

          {/* Main editorial reading surface */}
          <AnimatePresence mode="wait">
            {isPromisesView ? (
              <motion.section
                key="promises-library"
                className={styles.promisesSection}
                aria-labelledby="promises-heading"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              >
                <div className={`${styles.promisesIntroCard} paper-surface`}>
                  <div className={styles.paperInner}>
                    <p className={styles.eyebrow}>{PROMISES_OF_GOD_INTRO.eyebrow}</p>
                    <h2 id="promises-heading" className={styles.promisesTitle}>
                      {PROMISES_OF_GOD_INTRO.title}
                    </h2>
                    <p className={styles.text}>{PROMISES_OF_GOD_INTRO.description}</p>
                  </div>
                </div>

                <ul className={styles.promisesGrid}>
                  {PROMISES_OF_GOD_LIBRARY.map((entry) => (
                    <li key={entry.id} className={`${styles.promiseCard} liquid-glass`}>
                      <div className={styles.promiseTop}>
                        <span className={styles.promiseCategory}>{entry.category}</span>
                        <span
                          className={`${styles.scopeBadge} ${
                            entry.scope === 'universal'
                              ? styles.scopeUniversal
                              : styles.scopeContextual
                          }`}
                        >
                          {entry.scopeLabel}
                        </span>
                      </div>
                      <h3 className={styles.promiseHeading}>{entry.title}</h3>
                      <p className={styles.promiseRef}>
                        {entry.scriptureReference} · {entry.translation}
                      </p>
                      <p className={styles.promiseText}>{entry.contextExplanation}</p>
                      <p className={styles.promiseWisdom}>{entry.howToReadWisely}</p>
                    </li>
                  ))}
                </ul>
              </motion.section>
            ) : (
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
                    <div>
                      <p className={styles.eyebrow}>
                        Section {active.chapterNumber} of 7 · {active.themeTags.join(' · ')}
                      </p>
                      <h2 className={styles.chapterMainTitle}>{active.chapterTitle}</h2>
                    </div>
                    <SunflowerGlyph size={22} />
                  </div>

                  {/* 1. Opening Prayer — exactly 3 separate short lines */}
                  <div className={styles.prayerBox}>
                    <p className={styles.label}>1. Opening Prayer</p>
                    <div className={styles.prayerLines}>
                      {active.openingPrayerLines.map((line, i) => (
                        <p key={i} className={styles.prayerLine}>
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* 2. Primary Scripture reference — NKJV */}
                  <div className={styles.scriptureBox}>
                    <p className={styles.label}>2. Primary Scripture ({active.translation})</p>
                    <p className={styles.ref}>
                      {active.scriptureReference}{' '}
                      <span className={styles.transTag}>{active.translation}</span>
                    </p>
                    {active.supportingReferences && active.supportingReferences.length > 0 ? (
                      <p className={styles.supportingRefs}>
                        Suggested cross-references ({active.translation}):{' '}
                        {active.supportingReferences.join(' · ')}
                      </p>
                    ) : null}
                    <p className={styles.transNote}>
                      Open in your authorised {active.translation} Bible — exact verse text is intentionally omitted rather than invented.
                    </p>
                  </div>

                  {/* 3. Brief biblical context & explanation */}
                  <div className={styles.block}>
                    <h3 className={styles.label}>3. Biblical Context &amp; Explanation</h3>
                    <p className={styles.text}>{active.contextExplanation}</p>
                    {active.guardrailNote ? (
                      <p className={styles.guardrailNote}>{active.guardrailNote}</p>
                    ) : null}
                  </div>

                  {/* Optional verified Apostle Ji quote — hidden unless verified quote exists */}
                  {active.verifiedTeachingQuote ? (
                    <div className={styles.verifiedQuoteBox}>
                      <p className={styles.label}>
                        Direct Quotation · {active.verifiedTeachingSource ?? 'Verified Source'}
                      </p>
                      <blockquote className={styles.verifiedQuote}>
                        “{active.verifiedTeachingQuote}”
                      </blockquote>
                    </div>
                  ) : null}

                  {/* 4, 5 & 6. Five distinct declarations — one-at-a-time navigation + view all 5 */}
                  <div className={styles.declarationsBox}>
                    <div className={styles.declarationsTop}>
                      <div>
                        <h3 className={styles.label}>4. Five Scripture-Based Declarations</h3>
                        <p className={styles.declSub}>
                          {viewAllDeclarations
                            ? 'Viewing all 5 declarations together'
                            : `Declaration ${declarationIdx + 1} of ${active.declarations.length}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        className={styles.viewAllBtn}
                        onClick={() => setViewAllDeclarations((prev) => !prev)}
                        aria-pressed={viewAllDeclarations}
                      >
                        {viewAllDeclarations ? 'Step one at a time' : 'View all 5 together'}
                      </button>
                    </div>

                    {viewAllDeclarations ? (
                      <ol className={styles.declListAll}>
                        {active.declarations.map((text, idx) => (
                          <li key={idx} className={styles.declAllItem}>
                            <span className={styles.declNum}>{idx + 1}</span>
                            <p className={styles.declTextAll}>“{text}”</p>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <div className={styles.declSingle} style={{ overflow: 'hidden' }}>
                        <AnimatePresence mode="wait" custom={slideDirection}>
                          <motion.p
                            key={`${active.id}-${declarationIdx}`}
                            custom={slideDirection}
                            variants={prefersReducedMotion ? undefined : slideVariants}
                            className={styles.declaration}
                            initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
                            animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                            exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                            transition={{ duration: prefersReducedMotion ? 0.14 : 0.24, ease: EASE_OUT }}
                          >
                            “{active.declarations[declarationIdx]}”
                          </motion.p>
                        </AnimatePresence>

                        <div className={styles.declNavRow}>
                          <button
                            type="button"
                            className={styles.navStepBtn}
                            onClick={() => {
                              setSlideDirection(-1);
                              setDeclarationIdx(
                                (prev) =>
                                  (prev - 1 + active.declarations.length) %
                                  active.declarations.length,
                              );
                            }}
                            aria-label="Previous declaration"
                          >
                            <ChevronLeftIcon size={15} />
                            Previous
                          </button>

                          <div className={styles.progressDots} aria-label="Declaration progress">
                            {active.declarations.map((_, i) => (
                              <button
                                key={i}
                                type="button"
                                className={`${styles.progressDot} ${i === declarationIdx ? styles.progressDotActive : ''}`}
                                onClick={() => {
                                  setSlideDirection(i >= declarationIdx ? 1 : -1);
                                  setDeclarationIdx(i);
                                }}
                                aria-label={`Go to declaration ${i + 1}`}
                                aria-pressed={i === declarationIdx}
                              />
                            ))}
                          </div>

                          <button
                            type="button"
                            className={styles.navStepBtn}
                            onClick={() => {
                              setSlideDirection(1);
                              setDeclarationIdx(
                                (prev) => (prev + 1) % active.declarations.length,
                              );
                            }}
                            aria-label="Next declaration"
                          >
                            Next
                            <ChevronRightIcon size={15} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 7. Single coherent personal reflection experience */}
                  <PersonalReflectionPanel
                    parentId={`declaration:${active.id}`}
                    parentType="declaration"
                    parentTitle={active.chapterTitle}
                    heading="Personal Reflection"
                    tone="paper"
                  />

                  {/* 8. Optional short personal note */}
                  <div className={styles.personalBox}>
                    <p className={styles.personalLabel}>A short personal note for you</p>
                    <p className={styles.personalText}>{active.personalNote}</p>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
