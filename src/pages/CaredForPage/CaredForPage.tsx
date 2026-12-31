import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { CARE_REMINDERS } from '../../data/caredForData';
import styles from './CaredForPage.module.css';

export function CaredForPage() {
  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="forest" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Gentle Check-Ins"
          title="A Little Reminder That You Are Cared For"
          description="Not a checklist to grade yourself on — just small, warm reminders from a friend who hopes you eat well, rest softly, and stay kind to yourself."
          accent="gold"
        />

        <ul className={styles.grid}>
          {CARE_REMINDERS.map((item) => (
            <li key={item.id} className={`${styles.card} paper-surface`}>
              <div className={styles.inner}>
                <div className={styles.top}>
                  <h2 className={styles.question}>{item.question}</h2>
                  <SunflowerGlyph size={18} />
                </div>
                <p className={styles.note}>{item.gentleNote}</p>
                <p className={styles.personal}>{item.personalLine}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
