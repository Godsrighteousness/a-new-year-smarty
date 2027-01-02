import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { AudioTrackRecord } from '../types/sanctuary';

interface AudioControllerValue {
  activeTrackId: string | null;
  activeTrackTitle: string | null;
  activeSourceKind: 'none' | 'track' | 'ambient';
  isPlaying: boolean;
  isAmbientOn: boolean;
  isShuffleOn: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  errorMessage: string | null;
  attachLocalFile: (trackId: string, file: File) => string;
  getResolvedUrl: (track: AudioTrackRecord) => string | null;
  playTrack: (track: AudioTrackRecord, playlist?: readonly AudioTrackRecord[]) => void;
  playRandomTrack: (tracks: readonly AudioTrackRecord[]) => boolean;
  toggleShuffle: () => void;
  togglePlayPause: () => void;
  stopAll: () => void;
  seek: (seconds: number) => void;
  setVolume: (nextVolume: number) => void;
  toggleAmbientTone: () => void;
  skipNext: () => void;
  skipPrev: () => void;
  clearError: () => void;
}

const AudioControllerContext = createContext<AudioControllerValue | null>(null);

interface AmbientPadRefs {
  ctx: AudioContext;
  masterGain: GainNode;
  oscillators: OscillatorNode[];
}

/**
 * Single centralized audio controller for the entire website.
 * Guarantees zero overlapping audio (track vs. ambient tone are mutually exclusive)
 * and zero audible autoplay before an explicit user click.
 */
export function AudioControllerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ambientRef = useRef<AmbientPadRefs | null>(null);
  const localUrlsRef = useRef<Map<string, string>>(new Map());
  const playlistRef = useRef<readonly AudioTrackRecord[]>([]);
  const activeTrackRef = useRef<AudioTrackRecord | null>(null);

  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [activeTrackTitle, setActiveTrackTitle] = useState<string | null>(null);
  const [activeSourceKind, setActiveSourceKind] = useState<'none' | 'track' | 'ambient'>('none');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAmbientOn, setIsAmbientOn] = useState(false);
  const [isShuffleOn, setIsShuffleOn] = useState(false);
  const isShuffleRef = useRef(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.68);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Create one detached audio element for the lifetime of the app.
  useEffect(() => {
    const audio = new Audio();
    const localUrls = localUrlsRef.current;
    audio.preload = 'metadata';
    audio.volume = 0.68;
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnded = () => {
      if (isShuffleRef.current) {
        const playable = playlistRef.current.filter((t) =>
          Boolean(localUrlsRef.current.get(t.id) ?? t.sourceUrl),
        );
        if (playable.length > 0) {
          const candidates =
            playable.length > 1
              ? playable.filter((t) => t.id !== activeTrackRef.current?.id)
              : playable;
          const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? playable[0];
          const nextUrl = pick ? (localUrlsRef.current.get(pick.id) ?? pick.sourceUrl ?? null) : null;
          if (pick && nextUrl) {
            activeTrackRef.current = pick;
            setActiveTrackId(pick.id);
            setActiveTrackTitle(pick.title);
            setActiveSourceKind('track');
            setCurrentTime(0);
            setDuration(0);
            audio.src = nextUrl;
            void audio.play().then(
              () => setIsPlaying(true),
              () => setIsPlaying(false),
            );
            return;
          }
        }
      }
      setIsPlaying(false);
    };
    const onError = () => {
      setIsPlaying(false);
      setErrorMessage('Could not play this audio source. Try attaching a local MP3/WAV/M4A file or checking the URL.');
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onDuration);
    audio.addEventListener('durationchange', onDuration);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onDuration);
      audio.removeEventListener('durationchange', onDuration);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      localUrls.forEach((url) => URL.revokeObjectURL(url));
      localUrls.clear();
      if (ambientRef.current) {
        ambientRef.current.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // Already stopped
          }
        });
        void ambientRef.current.ctx.close();
        ambientRef.current = null;
      }
    };
  }, []);

  const stopAmbientInternal = useCallback(() => {
    const pad = ambientRef.current;
    if (!pad) {
      setIsAmbientOn(false);
      return;
    }
    const now = pad.ctx.currentTime;
    pad.masterGain.gain.cancelScheduledValues(now);
    pad.masterGain.gain.setTargetAtTime(0, now, 0.22);
    window.setTimeout(() => {
      pad.oscillators.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // Already stopped
        }
      });
      void pad.ctx.close();
    }, 650);
    ambientRef.current = null;
    setIsAmbientOn(false);
  }, []);

  const getResolvedUrl = useCallback((track: AudioTrackRecord): string | null => {
    return localUrlsRef.current.get(track.id) ?? track.sourceUrl ?? null;
  }, []);

  const attachLocalFile = useCallback((trackId: string, file: File): string => {
    const existing = localUrlsRef.current.get(trackId);
    if (existing) {
      URL.revokeObjectURL(existing);
    }
    const objectUrl = URL.createObjectURL(file);
    localUrlsRef.current.set(trackId, objectUrl);
    return objectUrl;
  }, []);

  const playTrack = useCallback(
    (track: AudioTrackRecord, playlist?: readonly AudioTrackRecord[]) => {
      const audio = audioRef.current;
      if (!audio) {
        return;
      }
      if (playlist) {
        playlistRef.current = playlist;
      }
      const resolvedUrl = getResolvedUrl(track);
      if (!resolvedUrl) {
        setErrorMessage(`No audio file is attached to “${track.title}” yet. Attach a file or URL first.`);
        return;
      }

      // Guarantee zero overlap with the ambient sanctuary pad
      stopAmbientInternal();
      setErrorMessage(null);

      if (activeTrackRef.current?.id === track.id && audio.src === resolvedUrl) {
        if (audio.paused) {
          audio.volume = volume;
          void audio.play().then(
            () => {
              setIsPlaying(true);
              setActiveSourceKind('track');
            },
            () => setErrorMessage('Playback was blocked by the browser. Click play again to start.'),
          );
        } else {
          audio.pause();
          setIsPlaying(false);
        }
        return;
      }

      activeTrackRef.current = track;
      setActiveTrackId(track.id);
      setActiveTrackTitle(track.title);
      setActiveSourceKind('track');
      setCurrentTime(0);
      setDuration(0);

      audio.pause();
      audio.src = resolvedUrl;
      audio.volume = volume;
      void audio.play().then(
        () => setIsPlaying(true),
        () => {
          setIsPlaying(false);
          setErrorMessage('Could not start playback. Verify the file format or direct audio link.');
        },
      );
    },
    [getResolvedUrl, stopAmbientInternal, volume],
  );

  const toggleAmbientTone = useCallback(() => {
    const audio = audioRef.current;
    if (ambientRef.current) {
      stopAmbientInternal();
      setActiveSourceKind('none');
      setActiveTrackTitle(null);
      return;
    }

    // Pause any active song/prayer recording so audio never overlaps
    if (audio && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    }

    setErrorMessage(null);
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      setErrorMessage('Your browser does not support gentle ambient sound synthesis.');
      return;
    }

    const ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 390;
    filter.Q.value = 0.7;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.gain.setTargetAtTime(Math.max(0.02, volume * 0.14), ctx.currentTime, 0.5);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Warm, peaceful soft D-major-9th sanctuary chord
    const freqs = [146.83, 220.0, 277.18, 329.63];
    const oscillators = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = idx % 2 === 0 ? -3 : 3;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.34 : 0.22;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return osc;
    });

    ambientRef.current = { ctx, masterGain, oscillators };
    activeTrackRef.current = null;
    setActiveTrackId(null);
    setActiveTrackTitle('Gentle Sanctuary Tone (Dmaj9)');
    setActiveSourceKind('ambient');
    setIsAmbientOn(true);
    setIsPlaying(false);
  }, [stopAmbientInternal, volume]);

  const togglePlayPause = useCallback(() => {
    if (activeSourceKind === 'ambient') {
      toggleAmbientTone();
      return;
    }
    const audio = audioRef.current;
    if (!audio || !activeTrackRef.current) {
      return;
    }
    if (audio.paused) {
      stopAmbientInternal();
      void audio.play().then(
        () => setIsPlaying(true),
        () => setErrorMessage('Could not resume playback.'),
      );
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [activeSourceKind, stopAmbientInternal, toggleAmbientTone]);

  const stopAll = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    stopAmbientInternal();
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveSourceKind('none');
    setActiveTrackId(null);
    setActiveTrackTitle(null);
    activeTrackRef.current = null;
  }, [stopAmbientInternal]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) {
      return;
    }
    const clamped = Math.max(0, Math.min(audio.duration || 0, seconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    if (ambientRef.current) {
      ambientRef.current.masterGain.gain.setTargetAtTime(
        Math.max(0.01, clamped * 0.14),
        ambientRef.current.ctx.currentTime,
        0.12,
      );
    }
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffleOn((prev) => {
      const next = !prev;
      isShuffleRef.current = next;
      return next;
    });
  }, []);

  const playRandomTrack = useCallback(
    (tracks: readonly AudioTrackRecord[]): boolean => {
      const playable = tracks.filter((t) => Boolean(getResolvedUrl(t)));
      if (playable.length === 0) {
        return false;
      }
      const candidates =
        playable.length > 1
          ? playable.filter((t) => t.id !== activeTrackRef.current?.id)
          : playable;
      const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? playable[0];
      if (!chosen) {
        return false;
      }
      playTrack(chosen, tracks);
      return true;
    },
    [getResolvedUrl, playTrack],
  );

  const skipOffset = useCallback(
    (offset: number) => {
      const playable = playlistRef.current.filter((t) => Boolean(getResolvedUrl(t)));
      if (playable.length === 0) {
        return;
      }
      if (isShuffleRef.current && playable.length > 1) {
        const candidates = playable.filter((t) => t.id !== activeTrackId);
        const randomTrack = candidates[Math.floor(Math.random() * candidates.length)];
        if (randomTrack) {
          playTrack(randomTrack, playlistRef.current);
          return;
        }
      }
      const currentIdx = playable.findIndex((t) => t.id === activeTrackId);
      const nextIdx =
        currentIdx === -1
          ? 0
          : (currentIdx + offset + playable.length) % playable.length;
      const nextTrack = playable[nextIdx];
      if (nextTrack) {
        playTrack(nextTrack, playlistRef.current);
      }
    },
    [activeTrackId, getResolvedUrl, playTrack],
  );

  const skipNext = useCallback(() => skipOffset(1), [skipOffset]);
  const skipPrev = useCallback(() => skipOffset(-1), [skipOffset]);
  const clearError = useCallback(() => setErrorMessage(null), []);

  const value = useMemo<AudioControllerValue>(
    () => ({
      activeTrackId,
      activeTrackTitle,
      activeSourceKind,
      isPlaying,
      isAmbientOn,
      isShuffleOn,
      currentTime,
      duration,
      volume,
      errorMessage,
      attachLocalFile,
      getResolvedUrl,
      playTrack,
      playRandomTrack,
      toggleShuffle,
      togglePlayPause,
      stopAll,
      seek,
      setVolume,
      toggleAmbientTone,
      skipNext,
      skipPrev,
      clearError,
    }),
    [
      activeTrackId,
      activeTrackTitle,
      activeSourceKind,
      isPlaying,
      isAmbientOn,
      isShuffleOn,
      currentTime,
      duration,
      volume,
      errorMessage,
      attachLocalFile,
      getResolvedUrl,
      playTrack,
      playRandomTrack,
      toggleShuffle,
      togglePlayPause,
      stopAll,
      seek,
      setVolume,
      toggleAmbientTone,
      skipNext,
      skipPrev,
      clearError,
    ],
  );

  return <AudioControllerContext.Provider value={value}>{children}</AudioControllerContext.Provider>;
}

export function useAudioController(): AudioControllerValue {
  const ctx = useContext(AudioControllerContext);
  if (!ctx) {
    throw new Error('useAudioController must be used inside AudioControllerProvider');
  }
  return ctx;
}
