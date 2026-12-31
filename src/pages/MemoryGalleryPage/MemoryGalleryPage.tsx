import { useRef, useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PlusIcon, TrashIcon, UploadIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import { createId, getTodayIso } from '../../utils/storage';
import styles from './MemoryGalleryPage.module.css';

export function MemoryGalleryPage() {
  const { state, saveMemory, deleteMemory } = useAppData();
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [dateLabel, setDateLabel] = useState(getTodayIso());
  const [imageUrl, setImageUrl] = useState('');
  const [uploadedData, setUploadedData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (file.size > 1_200_000) {
      setError('Please select a smaller image (under 1.2 MB) for local browser storage, or drop it in public/media/photos/.');
      event.target.value = '';
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedData(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      return;
    }
    saveMemory({
      id: createId('mem'),
      title: title.trim(),
      caption: caption.trim(),
      dateLabel: dateLabel.trim() || getTodayIso(),
      imageDataUrl: uploadedData,
      imageUrl: imageUrl.trim() || null,
      category: 'Memory',
    });
    setTitle('');
    setCaption('');
    setImageUrl('');
    setUploadedData(null);
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="ivory" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Kept Separately From Letters"
          title="Memory Gallery"
          description="Your own private album for real photographs and captions. Zero fabricated photos — upload directly or drop files in public/media/photos/ and link ./media/photos/name.jpg."
          accent="gold"
        />

        <form className={`${styles.form} liquid-glass`} onSubmit={handleAdd}>
          <div className={styles.grid}>
            <input
              type="text"
              required
              placeholder="Memory title…"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={styles.input}
              aria-label="Memory title"
            />
            <input
              type="text"
              placeholder="Date or season…"
              value={dateLabel}
              onChange={(e) => setDateLabel(e.target.value)}
              className={styles.input}
              aria-label="Date or season"
            />
            <input
              type="text"
              placeholder="Optional ./media/photos/file.jpg or URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className={styles.input}
              aria-label="Image URL or media path"
            />
            <button type="button" className={styles.uploadBtn} onClick={() => fileRef.current?.click()}>
              <UploadIcon size={15} />
              {uploadedData ? 'Photo Ready (Replace)' : 'Attach Local Photo'}
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="sr-only" />
          </div>
          <input
            type="text"
            placeholder="Write a warm caption for this memory…"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className={styles.input}
            aria-label="Memory caption"
          />
          {error ? <p className={styles.error}>{error}</p> : null}
          <button type="submit" className={styles.primaryBtn}>
            <PlusIcon size={15} />
            Add Memory
          </button>
        </form>

        {state.memories.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>This gallery is waiting for real moments.</p>
            <p className={styles.emptyText}>Attach a photo above or save images inside public/media/photos/.</p>
          </div>
        ) : (
          <ul className={styles.gallery}>
            {state.memories.map((mem) => {
              const src = mem.imageDataUrl ?? mem.imageUrl;
              return (
                <li key={mem.id} className={`${styles.frame} paper-surface`}>
                  <div className={styles.frameInner}>
                    {src ? (
                      <img src={src} alt={mem.caption || mem.title} width={480} height={320} className={styles.img} />
                    ) : (
                      <div className={styles.noImg}>No photo attached yet</div>
                    )}
                    <div className={styles.meta}>
                      <div>
                        <p className={styles.memDate}>{mem.dateLabel}</p>
                        <h2 className={styles.memTitle}>{mem.title}</h2>
                        {mem.caption ? <p className={styles.memCaption}>{mem.caption}</p> : null}
                      </div>
                      <button
                        type="button"
                        className={styles.delBtn}
                        onClick={() => deleteMemory(mem.id)}
                        aria-label={`Delete ${mem.title}`}
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
