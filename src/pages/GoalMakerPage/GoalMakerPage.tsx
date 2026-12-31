import { useMemo, useState } from 'react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import { PlusIcon, TrashIcon } from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { useAppData } from '../../context/AppDataContext';
import styles from './GoalMakerPage.module.css';

export function GoalMakerPage() {
  const { state, addWeeklyGoal, updateWeeklyGoalProgress, deleteWeeklyGoal } = useAppData();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Future');
  const [target, setTarget] = useState('5');
  const [unit, setUnit] = useState('steps');
  const [dreamNote, setDreamNote] = useState('');

  const overall = useMemo(() => {
    if (state.weeklyGoals.length === 0) {
      return 0;
    }
    const sum = state.weeklyGoals.reduce((acc, g) => acc + Math.min(1, g.current / g.target), 0);
    return Math.round((sum / state.weeklyGoals.length) * 100);
  }, [state.weeklyGoals]);

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      return;
    }
    addWeeklyGoal(title, Number(target) || 1, unit, category, dreamNote);
    setTitle('');
    setDreamNote('');
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="gold" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="Separate From Daily Planner"
          title="Dreams & Goal Maker"
          description="Shape meaningful dreams and steady weekly goals without hustle guilt. Your future grows one faithful, peaceful step at a time."
          accent="gold"
        />

        <div className={`${styles.summary} liquid-glass`}>
          <div>
            <p className={styles.sumLabel}>Overall Progress</p>
            <p className={styles.sumValue}>{overall}%</p>
          </div>
          <div className={styles.barWrap} aria-hidden="true">
            <div className={styles.barFill} style={{ width: `${overall}%` }} />
          </div>
          <p className={styles.sumNote}>I trust your determination, Smarty — slow progress is still real progress.</p>
        </div>

        <form className={`${styles.form} liquid-glass`} onSubmit={handleCreate}>
          <div className={styles.grid}>
            <input
              type="text"
              required
              placeholder="Dream or goal title…"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={styles.input}
              aria-label="Goal title"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={styles.input}
              aria-label="Goal category"
            >
              <option value="Faith">Faith</option>
              <option value="Future">Future & Career</option>
              <option value="Health">Health & Rest</option>
              <option value="Family">Family</option>
              <option value="Joy">Joy & Creativity</option>
            </select>
            <input
              type="number"
              min="1"
              max="100"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className={styles.input}
              aria-label="Target count"
            />
            <input
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className={styles.input}
              aria-label="Unit"
              placeholder="days, chapters, steps"
            />
          </div>
          <input
            type="text"
            placeholder="Why this dream matters to you (optional)…"
            value={dreamNote}
            onChange={(e) => setDreamNote(e.target.value)}
            className={styles.input}
            aria-label="Why this goal matters"
          />
          <button type="submit" className={styles.primaryBtn}>
            <PlusIcon size={15} />
            Create Goal
          </button>
        </form>

        <ul className={styles.list}>
          {state.weeklyGoals.map((goal) => {
            const pct = Math.round((goal.current / goal.target) * 100);
            return (
              <li key={goal.id} className={`${styles.card} paper-surface`}>
                <div className={styles.cardInner}>
                  <div className={styles.cardTop}>
                    <div>
                      <p className={styles.cat}>{goal.category}</p>
                      <h2 className={styles.goalTitle}>{goal.title}</h2>
                    </div>
                    <button
                      type="button"
                      className={styles.delBtn}
                      onClick={() => deleteWeeklyGoal(goal.id)}
                      aria-label={`Delete ${goal.title}`}
                    >
                      <TrashIcon size={15} />
                    </button>
                  </div>
                  {goal.dreamNote ? <p className={styles.dreamNote}>{goal.dreamNote}</p> : null}
                  <div className={styles.progressRow}>
                    <span>
                      {goal.current} / {goal.target} {goal.unit}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className={styles.barWrapLight}>
                    <div className={styles.barFillLight} style={{ width: `${pct}%` }} />
                  </div>
                  <div className={styles.btns}>
                    <button
                      type="button"
                      className={styles.stepBtn}
                      onClick={() => updateWeeklyGoalProgress(goal.id, -1)}
                    >
                      −1
                    </button>
                    <button
                      type="button"
                      className={styles.stepBtnAdd}
                      onClick={() => updateWeeklyGoalProgress(goal.id, 1)}
                    >
                      +1 Step
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
