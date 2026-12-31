import type { RouteId } from '../../types/sanctuary';
import { StarGlyph } from '../StarGlyph/StarGlyph';
import styles from './MobileBottomNav.module.css';

interface MobileBottomNavProps {
  activeRouteId: RouteId;
  onNavigate: (routeId: RouteId) => void;
}

const MOBILE_ITEMS: readonly { id: RouteId; label: string }[] = [
  { id: 'welcome', label: 'Home' },
  { id: 'letters', label: 'Letters' },
  { id: 'heavy-heart', label: 'Refuge' },
  { id: 'prayer-jar', label: 'Prayers' },
  { id: 'quiet-room', label: 'Quiet' },
];

export function MobileBottomNav({ activeRouteId, onNavigate }: MobileBottomNavProps) {
  return (
    <nav className={`${styles.nav} liquid-glass`} aria-label="Quick mobile navigation">
      {MOBILE_ITEMS.map((item) => {
        const isActive = activeRouteId === item.id;
        return (
          <a
            key={item.id}
            href={item.id === 'welcome' ? '#/' : `#/${item.id}`}
            className={`${styles.item} ${isActive ? styles.itemActive : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                return;
              }
              e.preventDefault();
              onNavigate(item.id);
            }}
          >
            <span className={styles.starDot} aria-hidden="true">
              {isActive ? <StarGlyph size={12} /> : <span className={styles.idleDot} />}
            </span>
            <span className={styles.label}>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
