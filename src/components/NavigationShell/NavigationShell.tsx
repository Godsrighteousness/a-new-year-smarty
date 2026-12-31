import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { RouteDefinition, RouteId } from '../../types/sanctuary';
import { HEADER_PRIMARY_IDS } from '../../utils/router';
import { SearchIcon, SettingsIcon } from '../Icons/SanctuaryIcons';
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

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const GROUP_LABELS = {
  heart: 'Heart & Friendship',
  faith: 'Faith & Devotion',
  growth: 'Daily Care & Growth',
  sanctuary: 'Sanctuary & Vault',
} as const;

export function NavigationShell({
  routes,
  activeRouteId,
  onNavigate,
  onOpenSearch,
  onOpenSettings,
  brandTitle,
}: NavigationShellProps) {
  const prefersReducedMotion = useReducedMotion();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const primaryRoutes = HEADER_PRIMARY_IDS.map((id) =>
    routes.find((r) => r.id === id),
  ).filter((r): r is RouteDefinition => Boolean(r));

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

  return (
    <header className={styles.header}>
      <div className={`${styles.bar} liquid-glass`}>
        <a href="#/" className={styles.brand} onClick={(e) => handleLinkClick(e, 'welcome')}>
          <span className={styles.brandMark} aria-hidden="true">
            <StarGlyph size={17} />
          </span>
          <span className={styles.brandText}>{brandTitle}</span>
        </a>

        {/* Desktop clean liquid-glass navigation */}
        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {primaryRoutes.map((route) => {
              const isActive = route.id === activeRouteId;
              return (
                <li key={route.id} className={styles.navItem}>
                  <a
                    href={route.path}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleLinkClick(e, route.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className={styles.navLabel}>{route.shortLabel}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-travelling-star"
                        className={styles.travellingStar}
                        aria-hidden="true"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.14 }
                            : { type: 'spring', stiffness: 320, damping: 30 }
                        }
                      >
                        <StarGlyph size={12} />
                      </motion.span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={onOpenSearch}
            aria-label="Search sanctuary (Ctrl+K)"
            title="Search (Ctrl+K)"
          >
            <SearchIcon size={16} />
          </button>

          <button
            type="button"
            className={styles.iconButton}
            onClick={onOpenSettings}
            aria-label="Open settings and backup"
            title="Settings & Backup"
          >
            <SettingsIcon size={16} />
          </button>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="all-rooms-drawer"
            aria-label={drawerOpen ? 'Close all rooms menu' : 'Open all rooms menu'}
          >
            <span>Rooms</span>
            <StarGlyph size={13} />
          </button>
        </div>
      </div>

      {/* Complete 19-route liquid-glass directory drawer for both desktop & mobile */}
      <AnimatePresence initial={false}>
        {drawerOpen ? (
          <motion.nav
            key="all-rooms-drawer"
            id="all-rooms-drawer"
            className={`${styles.mobileNav} liquid-glass`}
            aria-label="All sanctuary rooms"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            <div className={styles.drawerGroups}>
              {(['heart', 'faith', 'growth', 'sanctuary'] as const).map((groupKey) => {
                const items = routes.filter((r) => r.group === groupKey);
                return (
                  <div key={groupKey} className={styles.groupBlock}>
                    <p className={styles.groupTitle}>{GROUP_LABELS[groupKey]}</p>
                    <ul className={styles.mobileList}>
                      {items.map((route) => {
                        const isActive = route.id === activeRouteId;
                        return (
                          <li key={route.id}>
                            <a
                              href={route.path}
                              className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                              onClick={(e) => handleLinkClick(e, route.id)}
                              aria-current={isActive ? 'page' : undefined}
                            >
                              <span className={styles.mobileLeft}>
                                <span className={styles.mobileStarSlot} aria-hidden="true">
                                  {isActive ? <StarGlyph size={12} /> : null}
                                </span>
                                <span className={styles.mobileLabel}>{route.label}</span>
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
