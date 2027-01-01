import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import { BotanicalLayer } from './components/BotanicalLayer/BotanicalLayer';
import { EncouragementToast } from './components/EncouragementToast/EncouragementToast';
import { MobileBottomNav } from './components/MobileBottomNav/MobileBottomNav';
import { MusicDock } from './components/MusicDock/MusicDock';
import { NavigationShell } from './components/NavigationShell/NavigationShell';
import { SearchModal } from './components/SearchModal/SearchModal';
import { SettingsModal } from './components/SettingsModal/SettingsModal';
import { AppDataProvider, useAppData } from './context/AppDataContext';
import { AudioControllerProvider } from './context/AudioControllerContext';
import { WelcomePage } from './pages/WelcomePage/WelcomePage';
import type { RouteId } from './types/sanctuary';
import { navigateToRoute, parseHashRoute, SANCTUARY_ROUTES } from './utils/router';

// Lazy-load every inner sanctuary room for fast initial mobile load.
const FriendshipPage = lazy(() =>
  import('./pages/FriendshipPage/FriendshipPage').then((m) => ({ default: m.FriendshipPage })),
);
const LettersPage = lazy(() =>
  import('./pages/LettersPage/LettersPage').then((m) => ({ default: m.LettersPage })),
);
const MemoryGalleryPage = lazy(() =>
  import('./pages/MemoryGalleryPage/MemoryGalleryPage').then((m) => ({ default: m.MemoryGalleryPage })),
);
const CaredForPage = lazy(() =>
  import('./pages/CaredForPage/CaredForPage').then((m) => ({ default: m.CaredForPage })),
);
const HeavyHeartPage = lazy(() =>
  import('./pages/HeavyHeartPage/HeavyHeartPage').then((m) => ({ default: m.HeavyHeartPage })),
);
const OpenWhenPage = lazy(() =>
  import('./pages/OpenWhenPage/OpenWhenPage').then((m) => ({ default: m.OpenWhenPage })),
);
const PrayerJarPage = lazy(() =>
  import('./pages/PrayerJarPage/PrayerJarPage').then((m) => ({ default: m.PrayerJarPage })),
);
const DeclarationsPage = lazy(() =>
  import('./pages/DeclarationsPage/DeclarationsPage').then((m) => ({ default: m.DeclarationsPage })),
);
const RootedPage = lazy(() =>
  import('./pages/RootedPage/RootedPage').then((m) => ({ default: m.RootedPage })),
);
const ThirtyDaysPage = lazy(() =>
  import('./pages/ThirtyDaysPage/ThirtyDaysPage').then((m) => ({ default: m.ThirtyDaysPage })),
);
const TruthSetsFreePage = lazy(() =>
  import('./pages/TruthSetsFreePage/TruthSetsFreePage').then((m) => ({ default: m.TruthSetsFreePage })),
);
const SermonLibraryPage = lazy(() =>
  import('./pages/SermonLibraryPage/SermonLibraryPage').then((m) => ({ default: m.SermonLibraryPage })),
);
const WorshipRoomPage = lazy(() =>
  import('./pages/WorshipRoomPage/WorshipRoomPage').then((m) => ({ default: m.WorshipRoomPage })),
);
const PlannerPage = lazy(() =>
  import('./pages/PlannerPage/PlannerPage').then((m) => ({ default: m.PlannerPage })),
);
const GoalMakerPage = lazy(() =>
  import('./pages/GoalMakerPage/GoalMakerPage').then((m) => ({ default: m.GoalMakerPage })),
);
const JournalsPage = lazy(() =>
  import('./pages/JournalsPage/JournalsPage').then((m) => ({ default: m.JournalsPage })),
);
const FavouriteVaultPage = lazy(() =>
  import('./pages/FavouriteVaultPage/FavouriteVaultPage').then((m) => ({ default: m.FavouriteVaultPage })),
);
const QuietRoomPage = lazy(() =>
  import('./pages/QuietRoomPage/QuietRoomPage').then((m) => ({ default: m.QuietRoomPage })),
);

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function SanctuaryFallback() {
  return (
    <div
      style={{
        minHeight: '50vh',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--color-champagne)',
        fontSize: '0.875rem',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
      role="status"
      aria-live="polite"
    >
      Opening room…
    </div>
  );
}

function SanctuaryShell() {
  const { state, storageWarning, dismissStorageWarning } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const [activeRouteId, setActiveRouteId] = useState<RouteId>(() =>
    parseHashRoute(window.location.hash),
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const syncFromHash = () => setActiveRouteId(parseHashRoute(window.location.hash));
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const handleNavigate = useCallback((routeId: RouteId) => {
    navigateToRoute(routeId);
    setActiveRouteId(routeId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const brandTitle = `A New Year, ${state.settings.recipientName.trim() || 'Smarty'}`;

  const renderPage = () => {
    switch (activeRouteId) {
      case 'welcome':
        return <WelcomePage onNavigate={handleNavigate} />;
      case 'friendship':
        return <FriendshipPage />;
      case 'letters':
        return <LettersPage />;
      case 'memories':
        return <MemoryGalleryPage />;
      case 'cared-for':
        return <CaredForPage />;
      case 'heavy-heart':
        return <HeavyHeartPage />;
      case 'open-when':
        return <OpenWhenPage />;
      case 'prayer-jar':
        return <PrayerJarPage />;
      case 'declarations':
        return <DeclarationsPage />;
      case 'rooted':
        return <RootedPage />;
      case 'thirty-days':
        return <ThirtyDaysPage />;
      case 'truth':
        return <TruthSetsFreePage />;
      case 'sermons':
        return <SermonLibraryPage />;
      case 'worship':
        return <WorshipRoomPage />;
      case 'planner':
        return <PlannerPage onNavigate={handleNavigate} />;
      case 'goals':
        return <GoalMakerPage />;
      case 'journals':
        return <JournalsPage />;
      case 'vault':
        return <FavouriteVaultPage onNavigate={handleNavigate} />;
      case 'quiet-room':
        return <QuietRoomPage />;
    }
  };

  return (
    <div className="appShell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <BotanicalLayer enabled={state.settings.showPetals} />

      <NavigationShell
        routes={SANCTUARY_ROUTES}
        activeRouteId={activeRouteId}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        brandTitle={brandTitle}
      />

      <div className="mainViewport">
        {storageWarning ? (
          <div
            role="alert"
            style={{
              position: 'relative',
              zIndex: 40,
              maxWidth: '46rem',
              margin: '0.5rem auto 0',
              padding: '0.6rem 1rem',
              borderRadius: '0.75rem',
              border: '1px solid rgba(232, 154, 167, 0.45)',
              background: 'rgba(110, 38, 56, 0.35)',
              color: '#F1EAE0',
              fontSize: '0.8rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span>{storageWarning}</span>
            <button
              type="button"
              onClick={dismissStorageWarning}
              style={{
                background: 'transparent',
                border: '1px solid rgba(241, 234, 224, 0.35)',
                borderRadius: '9999px',
                padding: '0.2rem 0.65rem',
                fontSize: '0.75rem',
              }}
            >
              Dismiss
            </button>
          </div>
        ) : null}

        <Suspense fallback={<SanctuaryFallback />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRouteId}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </div>

      <MusicDock onOpenWorship={() => handleNavigate('worship')} />
      <MobileBottomNav activeRouteId={activeRouteId} onNavigate={handleNavigate} />
      <EncouragementToast />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppDataProvider>
        <AudioControllerProvider>
          <SanctuaryShell />
        </AudioControllerProvider>
      </AppDataProvider>
    </MotionConfig>
  );
}
