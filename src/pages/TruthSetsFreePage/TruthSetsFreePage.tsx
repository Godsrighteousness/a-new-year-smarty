import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { TRUTH_PAIRS } from '../../data/truthSetsFreeData';
import styles from './TruthSetsFreePage.module.css';

export function TruthSetsFreePage() {
  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="navy" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="John 8:31–32 · Gospel Clarity"
          title="Truth Sets Us Free"
          description="Gently setting aside shame, comparison, fear, and false formulas — letting what Jesus actually teaches become louder than tired thoughts."
          accent="gold"
        />

        <ul className={styles.list}>
          {TRUTH_PAIRS.map((item) => (
            <li key={item.id} className={`${styles.card} paper-surface`}>
              <div className={styles.inner}>
                <p className={styles.theme}>{item.theme}</p>
                <p className={styles.lie}>When you hear: {item.lie}</p>
                <div className={styles.truthBox}>
                  <p className={styles.truthLabel}>Gospel Truth · {item.scriptureRef}</p>
                  <p className={styles.truth}>{item.truth}</p>
                  <p className={styles.context}>{item.context}</p>
                </div>
                <p className={styles.personal}>{item.personalLine}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
