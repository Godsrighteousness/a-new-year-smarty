import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAudioController } from '../../context/AudioControllerContext';
import {
  CloseIcon,
  MusicIcon,
  PauseIcon,
  PlayIcon,
  ShuffleIcon,
  SkipNextIcon,
  SkipPrevIcon,
  VolumeIcon,
} from '../Icons/SanctuaryIcons';
import styles from './MusicDock.module.css';

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) {
    return '0:00';
  }
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function MusicDock({ onOpenWorship }: { onOpenWorship: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const {
    activeSourceKind,
    activeTrackTitle,
    isPlaying,
    isAmbientOn,
    isShuffleOn,
    currentTime,
    duration,
    volume,
    togglePlayPause,
    toggleShuffle,
    stopAll,
    setVolume,
    skipNext,
    skipPrev,
  } = useAudioController();

  const visible = activeSourceKind !== 'none';
  const active = isPlaying || isAmbientOn;

  return (
    <AnimatePresence initial={false}>
      {visible ? (
        <motion.aside
          key="music-dock"
          className={styles.dock}
          aria-label="Persistent music controller"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
        >
          <button type="button" className={styles.trackMeta} onClick={onOpenWorship}>
            <span className={styles.iconWrap} aria-hidden="true">
              <MusicIcon size={15} />
            </span>
            <span className={styles.metaText}>
              <span className={styles.title}>{activeTrackTitle ?? 'Sanctuary Audio'}</span>
              <span className={styles.sub}>
                {activeSourceKind === 'ambient'
                  ? 'Ambient tone · Click to stop'
                  : `${formatClock(currentTime)} / ${formatClock(duration)}`}
              </span>
            </span>
          </button>

          <div className={styles.controls}>
            {activeSourceKind === 'track' ? (
              <button
                type="button"
                className={`${styles.ctrlBtn} ${isShuffleOn ? styles.shuffleActive : ''}`}
                onClick={toggleShuffle}
                aria-label={isShuffleOn ? 'Disable shuffle' : 'Enable shuffle'}
                aria-pressed={isShuffleOn}
                title={isShuffleOn ? 'Shuffle on' : 'Shuffle off'}
              >
                <ShuffleIcon size={13} />
              </button>
            ) : null}

            {activeSourceKind === 'track' ? (
              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={skipPrev}
                aria-label="Previous track"
              >
                <SkipPrevIcon size={14} />
              </button>
            ) : null}

            <button
              type="button"
              className={styles.playBtn}
              onClick={togglePlayPause}
              aria-label={active ? 'Pause audio' : 'Play audio'}
            >
              {active ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
            </button>

            {activeSourceKind === 'track' ? (
              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={skipNext}
                aria-label="Next track"
              >
                <SkipNextIcon size={14} />
              </button>
            ) : null}

            <label className={styles.volumeWrap} aria-label="Volume">
              <VolumeIcon size={14} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className={styles.volumeSlider}
                aria-label="Audio volume"
              />
            </label>

            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={stopAll}
              aria-label="Stop and close audio bar"
            >
              <CloseIcon size={14} />
            </button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
