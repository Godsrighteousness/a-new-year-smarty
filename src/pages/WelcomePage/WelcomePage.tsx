import { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EDITABLE_SCRIPTURE_SAMPLE, WELCOME_CONTENT } from '../../data/welcomeContent';
import { NAV_GROUPS, SANCTUARY_ROUTES } from '../../utils/router';
import { useAppData } from '../../context/AppDataContext';
import type { RouteId } from '../../types/sanctuary';
import { Countdown } from '../../components/Countdown/Countdown';
import { DailyEncouragementCard } from '../../components/DailyEncouragementCard/DailyEncouragementCard';
import { HeroStar } from '../../components/HeroStar/HeroStar';
import { NightSky } from '../../components/NightSky/NightSky';
import { ScriptureCard } from '../../components/ScriptureCard/ScriptureCard';
import { SignatureSunflower } from '../../components/SignatureSunflower/SignatureSunflower';
import { SignatureTulip } from '../../components/SignatureTulip/SignatureTulip';
import styles from './WelcomePage.module.css';

interface WelcomePageProps {
  onNavigate: (routeId: RouteId) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SCRIPTURE_CARD_ID = 'scripture-reflection-card';

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  const { state } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [isScriptureOpen, setIsScriptureOpen] = useState(false);
  const starButtonRef = useRef<HTMLButtonElement | null>(null);
  const roomsRef = useRef<HTMLElement | null>(null);

  const innerRoutes = SANCTUARY_ROUTES.filter((route) => route.id !== 'welcome');
  const displayName = state.settings.recipientName.trim() || 'Smarty';
  const greetingTitle = `A New Year, ${displayName}`;

  const groupLabelMap = new Map(NAV_GROUPS.map((g) => [g.key, g.label]));

  const scriptureWithSettings = {
    ...EDITABLE_SCRIPTURE_SAMPLE,
    translationStatus:
      state.settings.preferredTranslation && state.settings.preferredTranslation !== 'Not yet selected'
        ? `${state.settings.preferredTranslation} · Reference & original reflection`
        : EDITABLE_SCRIPTURE_SAMPLE.translationStatus,
  };

  const handleToggleScripture = () => {
    setIsScriptureOpen((prev) => {
      const next = !prev;
      if (next) {
        window.requestAnimationFrame(() => {
          document.getElementById(SCRIPTURE_CARD_ID)?.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        });
      }
      return next;
    });
  };

  const handleCloseScripture = useCallback(() => {
    setIsScriptureOpen(false);
    window.requestAnimationFrame(() => {
      starButtonRef.current?.focus();
    });
  }, []);

  const handleExploreClick = () => {
    roomsRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <main id="main-content" className={styles.page}>
      <NightSky />

      <div className={styles.content}>
        <section className={styles.hero} aria-labelledby="welcome-heading">
          <HeroStar
            isOpen={isScriptureOpen}
            onToggle={handleToggleScripture}
            buttonRef={starButtonRef}
            controlsId={SCRIPTURE_CARD_ID}
            labelOpen={WELCOME_CONTENT.starAriaLabelOpen}
            labelClosed={WELCOME_CONTENT.starAriaLabelClosed}
            promptText={WELCOME_CONTENT.starPrompt}
          />

          <motion.p
            className={styles.eyebrow}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.24, ease: EASE_OUT }}
          >
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <span>{WELCOME_CONTENT.eyebrow}</span>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </motion.p>

          <motion.h1
            id="welcome-heading"
            className={styles.title}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: prefersReducedMotion ? 0 : 0.3, ease: EASE_OUT }}
          >
            {greetingTitle}
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.44, ease: EASE_OUT }}
          >
            {WELCOME_CONTENT.subtitle}
          </motion.p>

          <ScriptureCard
            id={SCRIPTURE_CARD_ID}
            isOpen={isScriptureOpen}
            onClose={handleCloseScripture}
            scripture={scriptureWithSettings}
          />

          <motion.div
            className={styles.countdownBlock}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.54, ease: EASE_OUT }}
          >
            <Countdown targetIso={WELCOME_CONTENT.targetTimestampIso} />
          </motion.div>

          <motion.div
            className={styles.ctaRow}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.64, ease: EASE_OUT }}
          >
            <button type="button" className={styles.exploreButton} onClick={handleExploreClick}>
              <span>{WELCOME_CONTENT.exploreCta}</span>
              <svg
                className={styles.ctaArrow}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3.5 8H12.5M8.5 4L12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </motion.div>

          {/* Editorial showcase pairing Sunflower & Tulip duet emblem with the daily note */}
          <motion.div
            className={styles.editorialShowcase}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.72, ease: EASE_OUT }}
          >
            <div className={styles.sunflowerFrame}>
              <div className={styles.sunflowerRing}>
                <div className={styles.blossomDuet}>
                  <div className={styles.duetSunflower}>
                    <SignatureSunflower size={136} />
                  </div>
                  <div className={styles.duetTulip}>
                    <SignatureTulip size={102} tilt={7} />
                  </div>
                </div>
              </div>
              <p className={styles.sunflowerCaption}>Sunflower &amp; Tulip · Growing toward the Light</p>
              <p className={styles.sunflowerVerse}>Colossians 2:6–7 · Rooted &amp; built up in Him</p>
            </div>

            <div className={styles.dailySlot}>
              <DailyEncouragementCard />
            </div>
          </motion.div>
        </section>

        {/* Directory of all sanctuary chapters */}
        <section
          ref={roomsRef}
          className={styles.roomsSection}
          aria-labelledby="sanctuary-rooms-heading"
        >
          <div className={styles.roomsIntro}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowRule} aria-hidden="true" />
              <span>Every room prepared for you</span>
              <span className={styles.eyebrowRule} aria-hidden="true" />
            </p>
            <h2 id="sanctuary-rooms-heading" className={styles.roomsTitle}>
              Step softly wherever today leads you
            </h2>
          </div>

          <ul className={styles.roomsGrid}>
            {innerRoutes.map((route, index) => (
              <motion.li
                key={route.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.025, 0.14),
                  ease: EASE_OUT,
                }}
              >
                <a
                  href={route.path}
                  className={styles.roomCard}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      onNavigate(route.id);
                    }
                  }}
                >
                  <div className={styles.roomCardTop}>
                    <span className={styles.roomIndex}>
                      {String(index + 2).padStart(2, '0')}
                    </span>
                    <span className={styles.roomGroup}>
                      {groupLabelMap.get(route.group) ?? route.eyebrow}
                    </span>
                  </div>
                  <h3 className={styles.roomName}>{route.label}</h3>
                  <p className={styles.roomDesc}>{route.description}</p>
                  <span className={styles.roomArrow} aria-hidden="true">
                    Enter room →
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </section>
      </div>

      <footer className={styles.footer}>
        <p className={styles.footerText}>Made with quiet gratitude · Rooted in grace</p>
      </footer>
    </main>
  );
}
