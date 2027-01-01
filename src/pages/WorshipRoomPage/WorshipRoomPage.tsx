import { useRef, useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import {
  HeartIcon,
  MusicIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  TrashIcon,
  UploadIcon,
  VolumeIcon,
} from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import { useAudioController } from '../../context/AudioControllerContext';
import type { AudioTrackKind, AudioTrackRecord } from '../../types/sanctuary';
import styles from './WorshipRoomPage.module.css';

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) {
    return '0:00';
  }
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function WorshipRoomPage() {
  const { state, addTrack, updateTrack, deleteTrack, toggleFavoriteTrack } = useAppData();
  const {
    activeTrackId,
    activeSourceKind,
    isPlaying,
    isAmbientOn,
    currentTime,
    duration,
    volume,
    errorMessage,
    attachLocalFile,
    getResolvedUrl,
    playTrack,
    seek,
    setVolume,
    toggleAmbientTone,
    clearError,
  } = useAudioController();

  const [filterFavs, setFilterFavs] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newKind, setNewKind] = useState<AudioTrackKind>('worship');
  const [newUrl, setNewUrl] = useState('');
  const attachRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const visibleTracks = filterFavs
    ? state.tracks.filter((t) => state.favoriteTrackIds.includes(t.id))
    : state.tracks;

  const apostleLiveRecordings = visibleTracks.filter(
    (t) => t.kind === 'prayer-recording',
  );
  const favouriteSongTracks = visibleTracks.filter((t) => t.kind === 'worship');

  const PROTECTED_TRACK_IDS = new Set([
    'apostle-prayer-01',
    'apostle-prayer-02',
    'apostle-prayer-03',
    'apostle-prayer-04',
    'fav-song-01',
    'fav-song-02',
    'fav-song-03',
    'fav-song-04',
    'fav-song-05',
    'track-prayer-1',
    'track-prayer-2',
    'track-prayer-3',
  ]);

  const handleAttachFile = (track: AudioTrackRecord, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    attachLocalFile(track.id, file);
    updateTrack({
      ...track,
      sourceName: file.name,
      durationHint: 'Local file attached (this session)',
    });
    event.target.value = '';
  };

  const handleAddTrack = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newTitle.trim()) {
      return;
    }
    addTrack({
      title: newTitle.trim(),
      artistOrLabel: newLabel.trim() || (newKind === 'prayer-recording' ? 'Prayer Recording' : 'Worship Song'),
      kind: newKind,
      durationHint: newUrl.trim() ? 'Direct URL' : 'Ready to attach',
      sourceUrl: newUrl.trim() || null,
      sourceName: newUrl.trim() ? 'Direct link' : null,
      notes: '',
    });
    setNewTitle('');
    setNewLabel('');
    setNewUrl('');
  };

  const renderTrackCard = (track: AudioTrackRecord) => {
    const isCurrent = activeSourceKind === 'track' && activeTrackId === track.id;
    const isTrackPlaying = isCurrent && isPlaying;
    const resolvedUrl = getResolvedUrl(track);
    const fav = state.favoriteTrackIds.includes(track.id);

    return (
      <li key={track.id} className={`${styles.trackCard} ${isCurrent ? styles.trackCurrent : ''}`}>
        <button
          type="button"
          className={`${styles.playCircle} ${!resolvedUrl ? styles.playCircleDisabled : ''}`}
          disabled={!resolvedUrl}
          onClick={() => playTrack(track, state.tracks)}
          aria-label={
            !resolvedUrl
              ? `${track.title} — audio coming soon`
              : isTrackPlaying
                ? `Pause ${track.title}`
                : `Play ${track.title}`
          }
          title={!resolvedUrl ? 'Audio coming soon — attach a local file to preview' : undefined}
        >
          {isTrackPlaying ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
        </button>

        <div className={styles.trackMeta}>
          <p className={styles.trackTitle}>{track.title}</p>
          <p className={styles.trackSub}>
            {track.artistOrLabel} ·{' '}
            {track.sourceName
              ? `Loaded: ${track.sourceName}`
              : resolvedUrl
                ? track.durationHint
                : 'Audio coming soon'}
          </p>
          {!resolvedUrl ? (
            <p className={styles.trackNotes}>
              Audio coming soon — attach a local file to preview.
            </p>
          ) : track.notes ? (
            <p className={styles.trackNotes}>{track.notes}</p>
          ) : null}
          {isCurrent && duration > 0 ? (
            <div className={styles.seekRow}>
              <span>{formatClock(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={duration}
                step="0.5"
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                className={styles.seekSlider}
                aria-label={`Seek ${track.title}`}
              />
              <span>{formatClock(duration)}</span>
            </div>
          ) : null}
        </div>

        <div className={styles.trackActions}>
          <button
            type="button"
            className={styles.attachBtn}
            onClick={() => attachRefs.current[track.id]?.click()}
            title="Attach local MP3/M4A/WAV file"
          >
            <UploadIcon size={14} />
            {resolvedUrl ? 'Replace' : 'Attach'}
          </button>
          <input
            ref={(el) => {
              attachRefs.current[track.id] = el;
            }}
            type="file"
            accept="audio/*"
            onChange={(e) => handleAttachFile(track, e)}
            className="sr-only"
          />

          <button
            type="button"
            className={`${styles.iconBtn} ${fav ? styles.favActive : ''}`}
            onClick={() => toggleFavoriteTrack(track.id)}
            aria-label={fav ? `Unfavorite ${track.title}` : `Favorite ${track.title}`}
            aria-pressed={fav}
          >
            <HeartIcon size={15} filled={fav} />
          </button>

          {!PROTECTED_TRACK_IDS.has(track.id) ? (
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => deleteTrack(track.id)}
              aria-label={`Delete ${track.title}`}
            >
              <TrashIcon size={14} />
            </button>
          ) : null}
        </div>
      </li>
    );
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="rose" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Central Sanctuary Audio"
          title="Worship Room"
          description="One unified player across the entire site — no overlapping audio, no autoplay before you press play. Enjoy the gentle sanctuary tone anytime, or attach a local audio file to preview a song or prayer recording."
          accent="rose"
          action={
            <button
              type="button"
              className={`${styles.ambientBtn} ${isAmbientOn ? styles.ambientOn : ''}`}
              onClick={toggleAmbientTone}
              aria-pressed={isAmbientOn}
            >
              <MusicIcon size={15} />
              {isAmbientOn ? 'Stop Ambient Tone' : 'Play Gentle Sanctuary Tone'}
            </button>
          }
        />

        {errorMessage ? (
          <div className={styles.errorBanner} role="alert">
            <span>{errorMessage}</span>
            <button type="button" onClick={clearError} className={styles.dismissBtn}>
              Dismiss
            </button>
          </div>
        ) : null}

        <div className={styles.controlsBar}>
          <label className={styles.volumeRow}>
            <VolumeIcon size={16} />
            <span>Master Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className={styles.volumeSlider}
            />
          </label>
          <button
            type="button"
            className={`${styles.filterPill} ${filterFavs ? styles.filterActive : ''}`}
            onClick={() => setFilterFavs((prev) => !prev)}
            aria-pressed={filterFavs}
          >
            <HeartIcon size={13} filled={filterFavs} />
            Favorites Only ({state.favoriteTrackIds.length})
          </button>
        </div>

        {/* Four Apostle Ji Live Prayer & Worship recordings */}
        <section className={styles.section} aria-labelledby="prayer-recordings-heading">
          <h2 id="prayer-recordings-heading" className={styles.sectionTitle}>
            Apostle Ji — Live Prayer & Worship (4 Recordings)
          </h2>
          {apostleLiveRecordings.length === 0 ? (
            <p className={styles.empty}>No favourite live prayer recordings selected yet.</p>
          ) : (
            <ul className={styles.trackList}>{apostleLiveRecordings.map(renderTrackCard)}</ul>
          )}
        </section>

        {/* Five Favourite Songs */}
        <section className={styles.section} aria-labelledby="worship-songs-heading">
          <h2 id="worship-songs-heading" className={styles.sectionTitle}>
            Favourite Songs (5 Slots)
          </h2>
          {favouriteSongTracks.length === 0 ? (
            <p className={styles.empty}>No favourite songs match this filter yet.</p>
          ) : (
            <ul className={styles.trackList}>{favouriteSongTracks.map(renderTrackCard)}</ul>
          )}
        </section>

        {/* Add new track */}
        <form className={styles.addForm} onSubmit={handleAddTrack}>
          <h2 className={styles.formTitle}>Add a Track or Audio Link</h2>
          <div className={styles.formGrid}>
            <input
              type="text"
              required
              placeholder="Track title…"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className={styles.input}
              aria-label="New track title"
            />
            <input
              type="text"
              placeholder="Artist or description…"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className={styles.input}
              aria-label="Artist or description"
            />
            <select
              value={newKind}
              onChange={(e) => setNewKind(e.target.value as AudioTrackKind)}
              className={styles.input}
              aria-label="Track kind"
            >
              <option value="worship">Worship Song</option>
              <option value="prayer-recording">Prayer Recording</option>
            </select>
            <input
              type="url"
              placeholder="Optional direct MP3/WAV URL (https://…)"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className={styles.input}
              aria-label="Direct audio URL"
            />
          </div>
          <button type="submit" className={styles.primaryBtn}>
            <PlusIcon size={15} />
            Add Slot
          </button>
        </form>
      </div>
    </main>
  );
}
