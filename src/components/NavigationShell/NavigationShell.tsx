import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAppData } from '../../context/AppDataContext';
import { useAudioController } from '../../context/AudioControllerContext';
import type { RouteDefinition, RouteId } from '../../types/sanctuary';
import { NAV_GROUPS } from '../../utils/router';
import {
  CloseIcon,
  MenuIcon,
  RouteIcon,
  SearchIcon,
  SettingsIcon,
  ShuffleIcon,
} from '../Icons/SanctuaryIcons';
import { StarGlyph } from '../StarGlyph/StarGlyph';
import styles from './NavigationShell.module.css';

interface NavigationShellProps {
  routes: readonly RouteDefinition[];
  activeRouteId: RouteId;
  onNavigate: (routeId: RouteId) => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  brandTitle: string;
}

const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export function NavigationShell({
  routes,
  activeRouteId,
  onNavigate,
  onOpenSearch,
  onOpenSettings,
  brandTitle,
}: NavigationShellProps) {
  const prefersReducedMotion = useReducedMotion();
  const { state } = useAppData();
  const { playRandomTrack } = useAudioController();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleQuickRandomWorship = (closeDrawer = false) => {
    const worshipTracks = state.tracks.filter((t) => t.kind === 'worship');
    const started = playRandomTrack(worshipTracks.length > 0 ? worshipTracks : state.tracks);
    if (!started) {
      onNavigate('worship');
    }
    if (closeDrawer) {
      setDrawerOpen(false);
    }
  };

  useEffect(() => {
    const onHashChange = () => setDrawerOpen(false);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, routeId: RouteId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(routeId);
    setDrawerOpen(false);
  };

  const renderGroupedLinks = (layoutIdPrefix: string) => (
    <div className={styles.groups}>
      {NAV_GROUPS.map((group) => {
        const items = routes.filter((r) => r.group === group.key);
        return (
          <div key={group.key} className={styles.groupBlock}>
            <p className={styles.groupTitle}>{group.label}</p>
            <ul className={styles.linkList}>
              {items.map((route) => {
                const isActive = route.id === activeRouteId;
                return (
                  <li key={route.id}>
                    <a
                      href={route.path}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                      onClick={(e) => handleLinkClick(e, route.id)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId={`${layoutIdPrefix}-active-indicator`}
                          className={styles.activePill}
                          aria-hidden="true"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.14 }
                              : { type: 'spring', stiffness: 360, damping: 32 }
                          }
                        />
                      ) : null}
                      <span className={styles.linkIconWrap} aria-hidden="true">
                        <RouteIcon routeId={route.id} size={14} />
                      </span>
                      <span className={styles.linkLabel}>{route.label}</span>
                      {isActive ? (
                        <span className={styles.activeStar} aria-hidden="true">
                          <StarGlyph size={10} />
                        </span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Persistent Left Liquid-Glass Sidebar (Desktop >= 1080px) */}
      <aside className={styles.sidebar} aria-label="Sanctuary navigation">
        <div className={styles.sidebarInner}>
          <a href="#/" className={styles.brand} onClick={(e) => handleLinkClick(e, 'welcome')}>
            <span className={styles.brandMark} aria-hidden="true">
              <StarGlyph size={18} />
            </span>
            <span className={styles.brandMeta}>
              <span className={styles.brandText}>{brandTitle}</span>
              <span className={styles.brandSub}>Christian Sanctuary</span>
            </span>
          </a>

          <div className={styles.sidebarUtilities}>
            <button
              type="button"
              className={styles.searchTrigger}
              onClick={onOpenSearch}
              aria-label="Search sanctuary (Ctrl+K)"
            >
              <SearchIcon size={14} />
              <span>Search sanctuary…</span>
              <kbd className={styles.kbd}>⌘K</kbd>
            </button>
          </div>

          <nav className={styles.sidebarNav} aria-label="All sanctuary rooms">
            {renderGroupedLinks('sidebar')}
          </nav>

          <div className={styles.sidebarFooter}>
            <button
              type="button"
              className={styles.quickWorshipBtn}
              onClick={() => handleQuickRandomWorship(false)}
              aria-label="Play random worship song or open Worship Room"
            >
              <ShuffleIcon size={13} />
              <span>Random Worship</span>
            </button>
            <button
              type="button"
              className={styles.settingsBtn}
              onClick={onOpenSettings}
              aria-label="Open settings and backup"
            >
              <SettingsIcon size={15} />
              <span>Settings & Backup</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header + Clean Glass Navigation Drawer (< 1080px) */}
      <header className={styles.mobileHeader}>
        <div className={`${styles.mobileBar} liquid-glass`}>
          <a href="#/" className={styles.mobileBrand} onClick={(e) => handleLinkClick(e, 'welcome')}>
            <span className={styles.brandMark} aria-hidden="true">
              <StarGlyph size={16} />
            </span>
            <span className={styles.mobileBrandText}>{brandTitle}</span>
          </a>

          <div className={styles.mobileActions}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={onOpenSearch}
              aria-label="Search sanctuary"
            >
              <SearchIcon size={16} />
            </button>
            <button
              type="button"
              className={styles.iconButton}
              onClick={onOpenSettings}
              aria-label="Settings and backup"
            >
              <SettingsIcon size={16} />
            </button>
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-sanctuary-drawer"
              aria-label="Open navigation menu"
            >
              <MenuIcon size={16} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence initial={false}>
        {drawerOpen ? (
          <motion.div
            key="mobile-drawer-overlay"
            className={styles.drawerOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerOpen(false)}
          >
            <motion.nav
              key="mobile-sanctuary-drawer"
              id="mobile-sanctuary-drawer"
              className={styles.drawerPanel}
              aria-label="Mobile sanctuary navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '-100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '-100%' }}
              transition={{ duration: 0.28, ease: EASE_DRAWER }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.drawerHead}>
                <a
                  href="#/"
                  className={styles.brand}
                  onClick={(e) => handleLinkClick(e, 'welcome')}
                >
                  <StarGlyph size={17} />
                  <span className={styles.brandText}>{brandTitle}</span>
                </a>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <CloseIcon size={16} />
                </button>
              </div>

              <div className={styles.drawerScroll}>{renderGroupedLinks('drawer')}</div>

              <div className={styles.sidebarFooter}>
                <button
                  type="button"
                  className={styles.quickWorshipBtn}
                  onClick={() => handleQuickRandomWorship(true)}
                  aria-label="Play random worship song or open Worship Room"
                >
                  <ShuffleIcon size={13} />
                  <span>Random Worship</span>
                </button>
                <button
                  type="button"
                  className={styles.settingsBtn}
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenSettings();
                  }}
                >
                  <SettingsIcon size={15} />
                  <span>Settings & Backup</span>
                </button>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
