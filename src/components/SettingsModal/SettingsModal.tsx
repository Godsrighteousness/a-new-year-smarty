import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAppData } from '../../context/AppDataContext';
import { CloseIcon, DownloadIcon, TrashIcon, UploadIcon } from '../Icons/SanctuaryIcons';
import styles from './SettingsModal.module.css';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { state, updateSettings, exportBackup, importBackup, resetAllData } = useAppData();
  const prefersReducedMotion = useReducedMotion();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pendingRestoreJson, setPendingRestoreJson] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    const text = await file.text();
    setPendingRestoreJson(text);
    setFeedback('Backup file loaded — confirm below to replace your current local entries.');
    event.target.value = '';
  };

  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.div
          key="settings-overlay"
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Sanctuary settings and backup"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.dialog}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.header}>
              <div>
                <p className={styles.eyebrow}>Preferences & Backup</p>
                <h2 className={styles.title}>Sanctuary Settings</h2>
              </div>
              <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close settings">
                <CloseIcon size={16} />
              </button>
            </div>

            <div className={styles.body}>
              <div className={styles.field}>
                <label htmlFor="pref-name" className={styles.label}>
                  Recipient greeting name
                </label>
                <input
                  id="pref-name"
                  type="text"
                  autoComplete="off"
                  value={state.settings.recipientName}
                  onChange={(e) => updateSettings({ recipientName: e.target.value })}
                  className={styles.input}
                  placeholder="Smarty…"
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="pref-translation" className={styles.label}>
                  Preferred Bible translation note
                </label>
                <input
                  id="pref-translation"
                  type="text"
                  autoComplete="off"
                  value={state.settings.preferredTranslation}
                  onChange={(e) => updateSettings({ preferredTranslation: e.target.value })}
                  className={styles.input}
                  placeholder="e.g. ESV, NKJV, NIV, or Not yet selected…"
                />
              </div>

              <label className={styles.toggleRow}>
                <input
                  type="checkbox"
                  checked={state.settings.showPetals}
                  onChange={(e) => updateSettings({ showPetals: e.target.checked })}
                />
                <span>
                  <strong>Gentle drifting sunflower petals</strong>
                  <small>Automatically pauses when reduced motion is enabled in your OS.</small>
                </span>
              </label>

              <label className={styles.toggleRow}>
                <input
                  type="checkbox"
                  checked={state.settings.journalVeilDefault}
                  onChange={(e) => updateSettings({ journalVeilDefault: e.target.checked })}
                />
                <span>
                  <strong>Veil new journal entries by default</strong>
                  <small>Blurs content in the Journals view until you deliberately reveal it.</small>
                </span>
              </label>

              <div className={styles.backupBox}>
                <p className={styles.backupTitle}>Local Backup & Future Supabase Sync</p>
                <p className={styles.backupText}>
                  All notes, letters, tasks, sermons, and journals are currently saved privately inside your browser. Export a JSON copy any time to keep everything safe.
                </p>

                <div className={styles.backupActions}>
                  <button
                    type="button"
                    className={styles.primaryBtn}
                    onClick={() => {
                      exportBackup();
                      setFeedback('JSON backup downloaded.');
                    }}
                  >
                    <DownloadIcon size={15} />
                    Export Backup
                  </button>

                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={() => fileRef.current?.click()}
                  >
                    <UploadIcon size={15} />
                    Import Backup
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportFile}
                    className="sr-only"
                  />
                </div>

                {pendingRestoreJson ? (
                  <div className={styles.confirmGroup}>
                    <span>Replace existing local data with this backup?</span>
                    <button
                      type="button"
                      className={styles.primaryBtn}
                      onClick={() => {
                        const res = importBackup(pendingRestoreJson);
                        setFeedback(res.ok ? 'Backup restored successfully (all modules updated).' : res.error);
                        setPendingRestoreJson(null);
                      }}
                    >
                      Confirm Restore
                    </button>
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      onClick={() => {
                        setPendingRestoreJson(null);
                        setFeedback('Restore cancelled. Your existing data was kept.');
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : null}

                {feedback ? (
                  <p className={styles.feedback} role="status" aria-live="polite">
                    {feedback}
                  </p>
                ) : null}
              </div>

              <div className={styles.dangerRow}>
                {confirmReset ? (
                  <div className={styles.confirmGroup}>
                    <span>Reset all local entries to defaults?</span>
                    <button
                      type="button"
                      className={styles.dangerConfirmBtn}
                      onClick={() => {
                        resetAllData();
                        setConfirmReset(false);
                        setFeedback('Local sanctuary data reset to starter state.');
                      }}
                    >
                      Yes, Reset
                    </button>
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      onClick={() => setConfirmReset(false)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={styles.resetTrigger}
                    onClick={() => setConfirmReset(true)}
                  >
                    <TrashIcon size={14} />
                    Reset local browser data
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
