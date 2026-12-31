import { useEffect, useMemo, useState } from 'react';
import { getCountdownSnapshot, type CountdownSnapshot } from '../utils/countdown';

/**
 * Tracks a live 1-second countdown toward an ISO timestamp.
 * Stops the interval automatically once the target moment has passed.
 */
export function useCountdown(targetIso: string): CountdownSnapshot {
  const targetMs = useMemo(() => Date.parse(targetIso), [targetIso]);
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    getCountdownSnapshot(targetMs, Date.now()),
  );

  useEffect(() => {
    const sync = () => {
      const next = getCountdownSnapshot(targetMs, Date.now());
      setSnapshot(next);
      return next.isComplete;
    };

    if (sync()) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      if (sync()) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [targetMs]);

  return snapshot;
}
