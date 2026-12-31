import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MusicIcon,
  PlusIcon,
  TrashIcon,
} from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { useAppData } from '../../context/AppDataContext';
import {
  ALL_ESSENTIALS_DONE_MESSAGE,
  getEveningPlannerMessage,
  TASK_COMPLETION_MESSAGES,
} from '../../data/plannerMessages';
import type { RouteId, TaskPriority } from '../../types/sanctuary';
import { getTodayIso } from '../../utils/storage';
import styles from './PlannerPage.module.css';

interface PlannerPageProps {
  onNavigate?: (routeId: RouteId) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getLast7Days(): { iso: string; shortLabel: string; dayNum: string }[] {
  const days: { iso: string; shortLabel: string; dayNum: string }[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    days.push({
      iso: toIsoDate(d.getFullYear(), d.getMonth(), d.getDate()),
      shortLabel: new Intl.DateTimeFormat('en-US', { weekday: 'narrow' }).format(d),
      dayNum: String(d.getDate()),
    });
  }
  return days;
}

export function PlannerPage({ onNavigate }: PlannerPageProps) {
  const {
    state,
    toggleEssential,
    addEssential,
    updateEssentialLabel,
    removeEssential,
    moveEssential,
    setWaterGlasses,
    setWaterGoal,
    addTask,
    toggleTask,
    deleteTask,
    moveTask,
    saveDailyNote,
    addHabit,
    toggleHabitDate,
    deleteHabit,
  } = useAppData();

  const prefersReducedMotion = useReducedMotion();
  const todayIso = getTodayIso();
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [newEssentialLabel, setNewEssentialLabel] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('medium');
  const [taskFilter, setTaskFilter] = useState<'selected' | 'all' | 'open'>('selected');
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCat, setNewHabitCat] = useState('Care');

  // Instant rotating personal appreciation toast on EVERY completed task
  const [appreciationIdx, setAppreciationIdx] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerTaskAppreciation = (willCompleteAll: boolean) => {
    if (willCompleteAll) {
      setToastMessage(ALL_ESSENTIALS_DONE_MESSAGE);
    } else {
      const nextMsg = TASK_COMPLETION_MESSAGES[appreciationIdx % TASK_COMPLETION_MESSAGES.length]!;
      setAppreciationIdx((prev) => prev + 1);
      setToastMessage(nextMsg);
    }
    window.setTimeout(() => {
      setToastMessage(null);
    }, 4400);
  };

  const completedEssIds = useMemo(
    () => state.completedEssentialIdsByDate[selectedDate] ?? [],
    [selectedDate, state.completedEssentialIdsByDate],
  );
  const waterGoal = state.waterTracker.goalGlasses;
  const waterCount = state.waterTracker.glassesByDate[selectedDate] ?? 0;

  const dayTasks = useMemo(
    () => state.tasks.filter((t) => t.dateIso === selectedDate),
    [selectedDate, state.tasks],
  );

  const dailyStats = useMemo(() => {
    const essentialsTotal = state.dailyEssentialsConfig.length;
    const essentialsDone = state.dailyEssentialsConfig.filter((item) =>
      completedEssIds.includes(item.id),
    ).length;
    const flexTotal = dayTasks.length;
    const flexDone = dayTasks.filter((t) => t.completed).length;
    const total = essentialsTotal + flexTotal;
    const done = essentialsDone + flexDone;
    const remaining = Math.max(0, total - done);
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    const allDone = total > 0 && done === total;
    return { done, total, remaining, percent, allDone };
  }, [completedEssIds, dayTasks, state.dailyEssentialsConfig]);

  const eveningMessage = useMemo(
    () => getEveningPlannerMessage(dailyStats.percent, dailyStats.allDone, selectedDate),
    [dailyStats.allDone, dailyStats.percent, selectedDate],
  );

  const monthLabel = useMemo(
    () =>
      new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(viewMonth),
    [viewMonth],
  );

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: ({ iso: string; day: number; hasActivity: boolean } | null)[] = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = toIsoDate(year, month, day);
      const hasEss = (state.completedEssentialIdsByDate[iso]?.length ?? 0) > 0;
      const hasWater = (state.waterTracker.glassesByDate[iso] ?? 0) > 0;
      cells.push({
        iso,
        day,
        hasActivity: state.tasks.some((t) => t.dateIso === iso) || hasEss || hasWater,
      });
    }
    return cells;
  }, [state.completedEssentialIdsByDate, state.tasks, state.waterTracker.glassesByDate, viewMonth]);

  const visibleTasks = useMemo(() => {
    if (taskFilter === 'all') {
      return state.tasks;
    }
    if (taskFilter === 'open') {
      return state.tasks.filter((t) => !t.completed);
    }
    return dayTasks;
  }, [dayTasks, state.tasks, taskFilter]);

  const weekDays = useMemo(() => getLast7Days(), []);
  const weeklyHabitPercent = useMemo(() => {
    if (state.habits.length === 0) {
      return 0;
    }
    const possible = state.habits.length * 7;
    const completed = state.habits.reduce(
      (sum, h) => sum + weekDays.filter((d) => h.completedDates.includes(d.iso)).length,
      0,
    );
    return Math.round((completed / possible) * 100);
  }, [state.habits, weekDays]);

  const handleToggleEssential = (essentialId: string) => {
    const currentlyDone = completedEssIds.includes(essentialId);
    toggleEssential(selectedDate, essentialId);
    if (!currentlyDone) {
      triggerTaskAppreciation(dailyStats.done + 1 === dailyStats.total);
    }
  };

  const handleToggleTask = (taskId: string, currentlyDone: boolean) => {
    toggleTask(taskId);
    if (!currentlyDone) {
      triggerTaskAppreciation(dailyStats.done + 1 === dailyStats.total);
    }
  };

  const handleAddEssential = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newEssentialLabel.trim()) {
      return;
    }
    addEssential(newEssentialLabel);
    setNewEssentialLabel('');
  };

  const handleCreateTask = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newTaskTitle.trim()) {
      return;
    }
    addTask(newTaskTitle, selectedDate, newTaskPriority);
    setNewTaskTitle('');
  };

  const handleCreateHabit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newHabitName.trim()) {
      return;
    }
    addHabit(newHabitName, newHabitCat);
    setNewHabitName('');
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="navy" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="A Gentle Daily Companion"
          title="Daily Planner"
          description="Take care of your spiritual life, responsibilities, health, and quiet moments — with warm appreciation after every single step."
          accent="gold"
          action={
            onNavigate ? (
              <button
                type="button"
                className={styles.todayBtn}
                onClick={() => onNavigate('goals')}
              >
                Open Dreams & Goal Maker →
              </button>
            ) : null
          }
        />

        {/* Instant personal appreciation banner on every completed task */}
        <AnimatePresence>
          {toastMessage ? (
            <motion.div
              key={toastMessage}
              className={styles.toast}
              role="status"
              aria-live="polite"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <SunflowerGlyph size={18} />
              <span>{toastMessage}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Daily Essentials + Evening Appreciation */}
        <section className={styles.essentialsWrap} aria-label="Daily essentials and appreciation">
          <div className={`${styles.panel} liquid-glass`}>
            <div className={styles.panelHead}>
              <div>
                <h2 className={styles.panelTitle}>Daily Essentials · {selectedDate}</h2>
                <p className={styles.metaHint}>
                  {dailyStats.done} completed · {dailyStats.remaining} remaining ({dailyStats.percent}%)
                </p>
              </div>
            </div>

            <div className={styles.progressTrack} aria-hidden="true">
              <div className={styles.progressFill} style={{ width: `${dailyStats.percent}%` }} />
            </div>

            <ul className={styles.essentialList}>
              {state.dailyEssentialsConfig.map((item) => {
                const done = completedEssIds.includes(item.id);
                return (
                  <li key={item.id} className={styles.essentialRow}>
                    <button
                      type="button"
                      className={`${styles.checkCircle} ${done ? styles.checked : ''}`}
                      onClick={() => handleToggleEssential(item.id)}
                      aria-label={`${item.label}: ${done ? 'completed' : 'not completed'}`}
                      aria-pressed={done}
                    >
                      {done ? <CheckIcon size={12} /> : null}
                    </button>
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => updateEssentialLabel(item.id, e.target.value)}
                      className={`${styles.essentialInput} ${done ? styles.taskDone : ''}`}
                      aria-label="Edit daily essential label"
                    />
                    {item.hasPrayerShortcut && onNavigate ? (
                      <button
                        type="button"
                        className={styles.shortcutBtn}
                        onClick={() => onNavigate('worship')}
                        title="Open prayer audio recordings"
                      >
                        <MusicIcon size={13} />
                        <span>Audio</span>
                      </button>
                    ) : null}
                    <div className={styles.rowActions}>
                      <button
                        type="button"
                        className={styles.miniBtn}
                        onClick={() => moveEssential(item.id, -1)}
                        aria-label={`Move ${item.label} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className={styles.miniBtn}
                        onClick={() => moveEssential(item.id, 1)}
                        aria-label={`Move ${item.label} down`}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className={styles.deleteBtn}
                        onClick={() => removeEssential(item.id)}
                        aria-label={`Remove ${item.label}`}
                      >
                        <TrashIcon size={13} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <form className={styles.inlineForm} onSubmit={handleAddEssential}>
              <input
                type="text"
                placeholder="Add another daily essential…"
                value={newEssentialLabel}
                onChange={(e) => setNewEssentialLabel(e.target.value)}
                className={styles.input}
                aria-label="New daily essential"
              />
              <button type="submit" className={styles.primaryBtn}>
                <PlusIcon size={14} />
                Add
              </button>
            </form>
          </div>

          <div className={styles.sideColumn}>
            <article className={`${styles.eveningCard} paper-surface`} aria-live="polite">
              <div className={styles.eveningInner}>
                <div className={styles.eveningTop}>
                  <SunflowerGlyph size={22} />
                  <span className={styles.eveningTag}>
                    {eveningMessage.tone === 'all-done'
                      ? 'Every essential complete'
                      : eveningMessage.tone === 'celebrate'
                        ? 'Evening appreciation'
                        : 'A gentle reminder'}
                  </span>
                </div>
                <p className={styles.eveningMessage}>“{eveningMessage.message}”</p>
                <p className={styles.eveningFoot}>
                  Daily progress: {dailyStats.percent}% · Your worth never depends on perfection.
                </p>
              </div>
            </article>

            {/* Water Tracker (adjustable goal, local date reset, zero medical claim) */}
            <section className={`${styles.panel} liquid-glass`} aria-label="Daily water tracker">
              <div className={styles.panelHead}>
                <div>
                  <h2 className={styles.panelTitle}>Water Tracker</h2>
                  <p className={styles.metaHint}>
                    {waterCount} of {waterGoal} glasses on {selectedDate}
                  </p>
                </div>
                <label className={styles.goalAdjust}>
                  <span>Goal</span>
                  <input
                    type="number"
                    min="1"
                    max="16"
                    value={waterGoal}
                    onChange={(e) => setWaterGoal(Number(e.target.value) || 4)}
                    className={styles.numInput}
                    aria-label="Daily water glass goal"
                  />
                </label>
              </div>

              <div className={styles.glassesRow}>
                {Array.from({ length: waterGoal }, (_, index) => {
                  const filled = index < waterCount;
                  return (
                    <button
                      key={index}
                      type="button"
                      className={`${styles.glassBtn} ${filled ? styles.glassFilled : ''}`}
                      onClick={() => setWaterGlasses(selectedDate, filled ? index : index + 1)}
                      aria-label={`Glass ${index + 1}: ${filled ? 'completed' : 'empty'}`}
                      aria-pressed={filled}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>

              <p className={styles.waterNote}>
                Small things done consistently can make a difference. Adjust your daily goal to whatever suits your own needs.
              </p>
            </section>
          </div>
        </section>

        <div className={styles.topGrid}>
          {/* Calendar card */}
          <section className={`${styles.panel} liquid-glass`} aria-label="Calendar">
            <div className={styles.panelHead}>
              <h2 className={styles.panelTitle}>{monthLabel}</h2>
              <div className={styles.monthBtns}>
                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={() => setViewMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))}
                  aria-label="Previous month"
                >
                  <ChevronLeftIcon size={16} />
                </button>
                <button
                  type="button"
                  className={styles.todayBtn}
                  onClick={() => {
                    const now = new Date();
                    setViewMonth(new Date(now.getFullYear(), now.getMonth(), 1));
                    setSelectedDate(todayIso);
                  }}
                >
                  Today
                </button>
                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={() => setViewMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))}
                  aria-label="Next month"
                >
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            </div>

            <div className={styles.weekdays} aria-hidden="true">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className={styles.calGrid}>
              {calendarCells.map((cell, idx) =>
                cell ? (
                  <button
                    key={cell.iso}
                    type="button"
                    className={`${styles.calDay} ${cell.iso === selectedDate ? styles.calSelected : ''} ${cell.iso === todayIso ? styles.calToday : ''}`}
                    onClick={() => setSelectedDate(cell.iso)}
                    aria-pressed={cell.iso === selectedDate}
                    aria-label={`${cell.iso}${cell.hasActivity ? ' (has activity)' : ''}`}
                  >
                    <span>{cell.day}</span>
                    {cell.hasActivity ? <span className={styles.dot} aria-hidden="true" /> : null}
                  </button>
                ) : (
                  <span key={`blank-${idx}`} className={styles.calBlank} />
                ),
              )}
            </div>

            <div className={styles.dailyNoteBox}>
              <label htmlFor="daily-focus-note" className={styles.subLabel}>
                Gentle end-of-day reflection · {selectedDate}
              </label>
              <textarea
                id="daily-focus-note"
                rows={3}
                value={state.dailyNotes[selectedDate] ?? ''}
                onChange={(e) => saveDailyNote(selectedDate, e.target.value)}
                placeholder="One calm thought, win, or prayer from today…"
                className={styles.textarea}
              />
            </div>
          </section>

          {/* Flexible tasks panel */}
          <section className={`${styles.panel} liquid-glass`} aria-label="Additional tasks">
            <div className={styles.panelHead}>
              <h2 className={styles.panelTitle}>Additional Tasks</h2>
              <div className={styles.filterGroup} role="tablist" aria-label="Filter tasks">
                {(
                  [
                    ['selected', 'Day'],
                    ['open', 'Open'],
                    ['all', 'All'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={taskFilter === key}
                    className={`${styles.filterPill} ${taskFilter === key ? styles.filterActive : ''}`}
                    onClick={() => setTaskFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <form className={styles.taskForm} onSubmit={handleCreateTask}>
              <label htmlFor="new-task-title" className="sr-only">
                New task title
              </label>
              <input
                id="new-task-title"
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder={`Add a task for ${selectedDate}…`}
                className={styles.input}
              />
              <label htmlFor="new-task-priority" className="sr-only">
                Priority
              </label>
              <select
                id="new-task-priority"
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
                className={styles.select}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <button type="submit" className={styles.primaryBtn}>
                <PlusIcon size={15} />
                Add
              </button>
            </form>

            {visibleTasks.length === 0 ? (
              <p className={styles.empty}>
                No extra tasks in this view yet. Add a small, realistic step above.
              </p>
            ) : (
              <ul className={styles.taskList}>
                {visibleTasks.map((task) => (
                  <li key={task.id} className={styles.taskRow}>
                    <button
                      type="button"
                      className={`${styles.checkCircle} ${task.completed ? styles.checked : ''}`}
                      onClick={() => handleToggleTask(task.id, task.completed)}
                      aria-label={task.completed ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}
                      aria-pressed={task.completed}
                    >
                      {task.completed ? <CheckIcon size={12} /> : null}
                    </button>
                    <div className={styles.taskInfo}>
                      <span className={task.completed ? styles.taskDone : styles.taskText}>
                        {task.title}
                      </span>
                      <span className={styles.taskMeta}>
                        {task.dateIso} · {task.priority}
                      </span>
                    </div>
                    <div className={styles.rowActions}>
                      <button
                        type="button"
                        className={styles.miniBtn}
                        onClick={() => moveTask(task.id, -1)}
                        aria-label={`Move ${task.title} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className={styles.miniBtn}
                        onClick={() => moveTask(task.id, 1)}
                        aria-label={`Move ${task.title} down`}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className={styles.deleteBtn}
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete ${task.title}`}
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Optional Gentle Habits Overview */}
        <section className={`${styles.panel} liquid-glass`} aria-label="Optional gentle habits">
          <div className={styles.panelHead}>
            <div>
              <h2 className={styles.panelTitle}>Optional Self-Care & Weekly Habit Calendar</h2>
              <p className={styles.metaHint}>
                Gentle weekly rhythm: {weeklyHabitPercent}% · No streaks or penalties for skipping a day.
              </p>
            </div>
          </div>

          <div className={styles.habitScroll}>
            <table className={styles.habitTable}>
              <thead>
                <tr>
                  <th scope="col">Optional Habit</th>
                  {weekDays.map((d) => (
                    <th key={d.iso} scope="col" className={styles.dayCol}>
                      <span>{d.shortLabel}</span>
                      <small>{d.dayNum}</small>
                    </th>
                  ))}
                  <th scope="col" aria-label="Remove" />
                </tr>
              </thead>
              <tbody>
                {state.habits.map((habit) => (
                  <tr key={habit.id}>
                    <td>
                      <span className={styles.habitName}>{habit.name}</span>
                      <small className={styles.habitCat}>{habit.category}</small>
                    </td>
                    {weekDays.map((d) => {
                      const done = habit.completedDates.includes(d.iso);
                      return (
                        <td key={d.iso} className={styles.dayCol}>
                          <button
                            type="button"
                            className={`${styles.habitDot} ${done ? styles.habitDone : ''}`}
                            onClick={() => toggleHabitDate(habit.id, d.iso)}
                            aria-label={`${habit.name} on ${d.iso}: ${done ? 'completed' : 'not completed'}`}
                            aria-pressed={done}
                          >
                            {done ? <CheckIcon size={11} /> : null}
                          </button>
                        </td>
                      );
                    })}
                    <td>
                      <button
                        type="button"
                        className={styles.deleteBtn}
                        onClick={() => deleteHabit(habit.id)}
                        aria-label={`Delete habit ${habit.name}`}
                      >
                        <TrashIcon size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form className={styles.inlineForm} onSubmit={handleCreateHabit}>
            <input
              type="text"
              placeholder="Add an optional habit…"
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              className={styles.input}
              aria-label="New habit name"
            />
            <input
              type="text"
              value={newHabitCat}
              onChange={(e) => setNewHabitCat(e.target.value)}
              className={styles.unitInput}
              aria-label="Habit category"
              placeholder="Care"
            />
            <button type="submit" className={styles.primaryBtn}>
              Add
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
