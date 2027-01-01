import { useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import type { ContentReflection, ReflectionParentType } from '../../types/sanctuary';
import { CheckIcon, EditIcon } from '../Icons/SanctuaryIcons';
import styles from './PersonalReflectionPanel.module.css';

interface PersonalReflectionPanelProps {
  parentId: string;
  parentType: ReflectionParentType;
  parentTitle: string;
  heading?: string;
  defaultOpen?: boolean;
  tone?: 'dark' | 'paper';
}

interface InnerFormProps {
  parentId: string;
  parentType: ReflectionParentType;
  parentTitle: string;
  saved: ContentReflection | undefined;
  heading: string;
  defaultOpen: boolean;
  tone: 'dark' | 'paper';
}

function ReflectionEditor({
  parentId,
  parentType,
  parentTitle,
  saved,
  heading,
  defaultOpen,
  tone,
}: InnerFormProps) {
  const { saveContentReflection } = useAppData();

  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [whatILearn, setWhatILearn] = useState(saved?.whatILearn ?? '');
  const [scriptureSpoke, setScriptureSpoke] = useState(saved?.scriptureSpoke ?? '');
  const [whatStoodOut, setWhatStoodOut] = useState(saved?.whatStoodOut ?? '');
  const [whatWillIApply, setWhatWillIApply] = useState(saved?.whatWillIApply ?? '');
  const [additionalNotes, setAdditionalNotes] = useState(saved?.additionalNotes ?? '');
  const [justSaved, setJustSaved] = useState(false);

  const hasSavedContent = Boolean(
    saved &&
      (saved.whatILearn ||
        saved.scriptureSpoke ||
        saved.whatStoodOut ||
        saved.whatWillIApply ||
        saved.additionalNotes),
  );

  const isDirty =
    whatILearn !== (saved?.whatILearn ?? '') ||
    scriptureSpoke !== (saved?.scriptureSpoke ?? '') ||
    whatStoodOut !== (saved?.whatStoodOut ?? '') ||
    whatWillIApply !== (saved?.whatWillIApply ?? '') ||
    additionalNotes !== (saved?.additionalNotes ?? '');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    saveContentReflection({
      parentId,
      parentType,
      parentTitle,
      whatILearn: whatILearn.trim(),
      scriptureSpoke: scriptureSpoke.trim(),
      whatStoodOut: whatStoodOut.trim(),
      whatWillIApply: whatWillIApply.trim(),
      additionalNotes: additionalNotes.trim(),
    });
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 3200);
  };

  return (
    <section
      className={`${styles.panel} ${tone === 'paper' ? styles.paperTone : styles.darkTone}`}
      aria-label={`${heading} for ${parentTitle}`}
    >
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{heading}</p>
          <p className={styles.subtitle}>
            {hasSavedContent
              ? `Saved locally · Last updated ${saved?.updatedAt}`
              : 'Keep what spoke to you — stored locally until cloud sync is enabled.'}
          </p>
        </div>
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          <EditIcon size={13} />
          {isOpen ? 'Collapse' : hasSavedContent ? 'View / Edit' : 'Write Reflection'}
        </button>
      </div>

      {isOpen ? (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <label className={styles.field}>
              <span>1. What did I learn?</span>
              <textarea
                rows={2}
                value={whatILearn}
                onChange={(e) => setWhatILearn(e.target.value)}
                placeholder="A truth, reminder, or insight…"
              />
            </label>
            <label className={styles.field}>
              <span>2. Which Scripture spoke to me?</span>
              <textarea
                rows={2}
                value={scriptureSpoke}
                onChange={(e) => setScriptureSpoke(e.target.value)}
                placeholder="Verse reference or phrase…"
              />
            </label>
            <label className={styles.field}>
              <span>3. What stood out?</span>
              <textarea
                rows={2}
                value={whatStoodOut}
                onChange={(e) => setWhatStoodOut(e.target.value)}
                placeholder="Something that caught your heart…"
              />
            </label>
            <label className={styles.field}>
              <span>4. What will I apply?</span>
              <textarea
                rows={2}
                value={whatWillIApply}
                onChange={(e) => setWhatWillIApply(e.target.value)}
                placeholder="One calm, practical step…"
              />
            </label>
          </div>

          <label className={styles.field}>
            <span>5. Additional personal notes</span>
            <textarea
              rows={2}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="Anything else you want to remember…"
            />
          </label>

          <div className={styles.actions}>
            <button type="submit" className={styles.saveBtn}>
              Save Reflection
            </button>
            {isDirty ? (
              <span className={styles.draftBadge} role="status">
                Unsaved draft
              </span>
            ) : justSaved ? (
              <span className={styles.savedBadge} role="status">
                <CheckIcon size={13} />
                Saved locally
              </span>
            ) : null}
          </div>
        </form>
      ) : null}
    </section>
  );
}

export function PersonalReflectionPanel({
  parentId,
  parentType,
  parentTitle,
  heading = 'Personal Reflection',
  defaultOpen = false,
  tone = 'dark',
}: PersonalReflectionPanelProps) {
  const { state } = useAppData();
  const saved = state.contentReflections?.[parentId];

  return (
    <ReflectionEditor
      key={parentId}
      parentId={parentId}
      parentType={parentType}
      parentTitle={parentTitle}
      saved={saved}
      heading={heading}
      defaultOpen={defaultOpen}
      tone={tone}
    />
  );
}
