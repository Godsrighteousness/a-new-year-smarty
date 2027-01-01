import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AtmosphereBackdrop } from '../../components/AtmosphereBackdrop/AtmosphereBackdrop';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CopyIcon,
  EditIcon,
  MusicIcon,
  PinIcon,
  PlusIcon,
  TrashIcon,
} from '../../components/Icons/SanctuaryIcons';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { SunflowerGlyph } from '../../components/SunflowerGlyph/SunflowerGlyph';
import { useAppData } from '../../context/AppDataContext';
import { getEveningPlannerMessage } from '../../data/plannerMessages';
import type {
  DailyEssentialItem,
  PlannerCategory,
  PlannerTask,
  RouteId,
  TaskPriority,
  TaskRecurrence,
  TaskSubtask,
} from '../../types/sanctuary';
import {
  getLast7Days,
  inferEssentialCategory,
  inferTaskCategory,
  isTaskDoneOnDate,
  isTaskSkippedOnDate,
  PLANNER_CATEGORIES,
  taskAppearsOnDate,
  toIsoDate,
} from '../../utils/plannerHelpers';
import { createId, getTodayIso } from '../../utils/storage';
import styles from './PlannerPage.module.css';

interface PlannerPageProps {
  onNavigate?: (routeId: RouteId) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

const RECURRENCE_LABELS: Record<TaskRecurrence, string> = {
  none: 'One-time',
  daily: 'Daily',
  weekdays: 'Weekdays',
  weekly: 'Weekly',
};

export function PlannerPage({ onNavigate }: PlannerPageProps) {
  const {
    state,
    toggleEssential,
    toggleSkipEssential,
    toggleRestDay,
    addEssential,
    updateEssential,
    removeEssential,
    moveEssential,
    setWaterGlasses,
    setWaterGoal,
    addTask,
    updateTask,
    duplicateTask,
    toggleTask,
    toggleSkipTask,
    deleteTask,
    moveTask,
    saveDailyNote,
    addHabit,
    toggleHabitDate,
    deleteHabit,
    triggerEncouragement,
    recordMilestone70,
    recordFiveAnchorsComplete,
  } = useAppData();

  const prefersReducedMotion = useReducedMotion();
  const todayIso = getTodayIso();
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  // New task composer state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<PlannerCategory>('responsibilities');
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>('medium');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [newTaskReminder, setNewTaskReminder] = useState(false);
  const [newTaskRecurrence, setNewTaskRecurrence] = useState<TaskRecurrence>('none');
  const [newTaskNotes, setNewTaskNotes] = useState('');

  // Inline editors
  const [editingAnchor, setEditingAnchor] = useState<DailyEssentialItem | null>(null);
  const [newAnchorSubtask, setNewAnchorSubtask] = useState('');
  const [editingTask, setEditingTask] = useState<PlannerTask | null>(null);
  const [newTaskSubtask, setNewTaskSubtask] = useState('');
  const [newEssentialLabel, setNewEssentialLabel] = useState('');
  const [newEssentialCategory, setNewEssentialCategory] = useState<PlannerCategory>('responsibilities');
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCat, setNewHabitCat] = useState('Care');

  const isRestDay = (state.restDays ?? []).includes(selectedDate);
  const completedEssIds = useMemo(
    () => state.completedEssentialIdsByDate[selectedDate] ?? [],
    [selectedDate, state.completedEssentialIdsByDate],
  );
  const skippedEssIds = useMemo(
    () => state.skippedEssentialIdsByDate?.[selectedDate] ?? [],
    [selectedDate, state.skippedEssentialIdsByDate],
  );
  const waterGoal = state.waterTracker.goalGlasses;
  const waterCount = state.waterTracker.glassesByDate[selectedDate] ?? 0;

  const dayTasks = useMemo(
    () => state.tasks.filter((t) => taskAppearsOnDate(t, selectedDate)),
    [selectedDate, state.tasks],
  );

  const pinnedAnchors = useMemo(
    () => state.dailyEssentialsConfig.filter((item) => item.isPinnedAnchor),
    [state.dailyEssentialsConfig],
  );

  const calcStatsForDate = useMemo(() => {
    return (iso: string) => {
      const cIds = state.completedEssentialIdsByDate[iso] ?? [];
      const sIds = state.skippedEssentialIdsByDate?.[iso] ?? [];
      const dTasks = state.tasks.filter((t) => taskAppearsOnDate(t, iso));

      let done = 0;
      let skipped = 0;
      let total = 0;

      for (const ess of state.dailyEssentialsConfig) {
        if (sIds.includes(ess.id)) {
          skipped += 1;
        } else {
          total += 1;
          if (cIds.includes(ess.id)) {
            done += 1;
          }
        }
      }
      for (const t of dTasks) {
        if (isTaskSkippedOnDate(t, iso)) {
          skipped += 1;
        } else {
          total += 1;
          if (isTaskDoneOnDate(t, iso)) {
            done += 1;
          }
        }
      }

      const remaining = Math.max(0, total - done);
      const percent = total > 0 ? Math.round((done / total) * 100) : 0;
      const allDone = total > 0 && done === total;
      const anchorsDoneCount = pinnedAnchors.filter((a) => cIds.includes(a.id)).length;
      const allAnchorsDone = pinnedAnchors.length > 0 && anchorsDoneCount === pinnedAnchors.length;
      return {
        done,
        skipped,
        total,
        remaining,
        percent,
        allDone,
        anchorsDoneCount,
        allAnchorsDone,
      };
    };
  }, [
    pinnedAnchors,
    state.completedEssentialIdsByDate,
    state.dailyEssentialsConfig,
    state.skippedEssentialIdsByDate,
    state.tasks,
  ]);

  const dailyStats = useMemo(() => calcStatsForDate(selectedDate), [calcStatsForDate, selectedDate]);

  const eveningMessage = useMemo(
    () =>
      isRestDay
        ? {
            tone: 'gentle' as const,
            message:
              'Today is marked as a rest day. You are deeply allowed to pause, restore your energy, and let grace hold everything quietly.',
          }
        : getEveningPlannerMessage(dailyStats.percent, dailyStats.allDone, selectedDate),
    [dailyStats.allDone, dailyStats.percent, isRestDay, selectedDate],
  );

  const monthLabel = useMemo(
    () => new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(viewMonth),
    [viewMonth],
  );

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: ({ iso: string; day: number; hasActivity: boolean; isRest: boolean } | null)[] = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = toIsoDate(year, month, day);
      const hasEss = (state.completedEssentialIdsByDate[iso]?.length ?? 0) > 0;
      const hasWater = (state.waterTracker.glassesByDate[iso] ?? 0) > 0;
      const isRest = (state.restDays ?? []).includes(iso);
      cells.push({
        iso,
        day,
        hasActivity:
          state.tasks.some((t) => t.dateIso === iso) || hasEss || hasWater,
        isRest,
      });
    }
    return cells;
  }, [
    state.completedEssentialIdsByDate,
    state.restDays,
    state.tasks,
    state.waterTracker.glassesByDate,
    viewMonth,
  ]);

  const weekDays = useMemo(() => getLast7Days(selectedDate), [selectedDate]);
  const weeklyOverview = useMemo(
    () =>
      weekDays.map((d) => ({
        ...d,
        stats: calcStatsForDate(d.iso),
        water: state.waterTracker.glassesByDate[d.iso] ?? 0,
        isRest: (state.restDays ?? []).includes(d.iso),
      })),
    [calcStatsForDate, state.restDays, state.waterTracker.glassesByDate, weekDays],
  );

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

  const usedMsgCount = state.encouragementState?.usedIds.length ?? 0;
  const recentAchievements = (state.achievements ?? []).slice(0, 6);

  const checkMilestonesAfterCompletion = (
    itemId: string,
    isEssentialItem: boolean,
  ) => {
    const nextCompletedEss = isEssentialItem
      ? [...new Set([...completedEssIds, itemId])]
      : completedEssIds;
    const anchorsNowDone = pinnedAnchors.filter((a) => nextCompletedEss.includes(a.id)).length;
    const nextDone = dailyStats.done + 1;
    const nextPercent =
      dailyStats.total > 0 ? Math.round((nextDone / dailyStats.total) * 100) : 0;

    if (
      pinnedAnchors.length > 0 &&
      anchorsNowDone === pinnedAnchors.length &&
      !(state.encouragementState?.fiveAnchorsDates ?? []).includes(selectedDate)
    ) {
      recordFiveAnchorsComplete(selectedDate);
      return;
    }
    if (
      nextPercent >= 70 &&
      !(state.encouragementState?.milestone70Dates ?? []).includes(selectedDate)
    ) {
      recordMilestone70(selectedDate);
      return;
    }
    triggerEncouragement({
      title: 'Well done, Smarty',
      tone: 'task',
      dedupeKey: `done-${selectedDate}-${itemId}`,
    });
  };

  const handleToggleEssential = (essentialId: string) => {
    const currentlyDone = completedEssIds.includes(essentialId);
    toggleEssential(selectedDate, essentialId);
    if (!currentlyDone) {
      checkMilestonesAfterCompletion(essentialId, true);
    }
  };

  const handleToggleTask = (task: PlannerTask) => {
    const currentlyDone = isTaskDoneOnDate(task, selectedDate);
    toggleTask(task.id, selectedDate);
    if (!currentlyDone) {
      checkMilestonesAfterCompletion(task.id, false);
    }
  };

  const handleCreateTask = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newTaskTitle.trim()) {
      return;
    }
    addTask(newTaskTitle, selectedDate, newTaskPriority, newTaskNotes, {
      category: newTaskCategory,
      scheduleTime: newTaskTime,
      reminderEnabled: newTaskReminder,
      recurrence: newTaskRecurrence,
    });
    setNewTaskTitle('');
    setNewTaskNotes('');
    setNewTaskTime('');
    setNewTaskReminder(false);
    setNewTaskRecurrence('none');
  };

  const handleAddEssential = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newEssentialLabel.trim()) {
      return;
    }
    addEssential(newEssentialLabel, 'custom', newEssentialCategory);
    setNewEssentialLabel('');
  };

  const handleSaveAnchorEdit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingAnchor || !editingAnchor.label.trim()) {
      return;
    }
    updateEssential(editingAnchor.id, {
      label: editingAnchor.label.trim(),
      description: editingAnchor.description ?? '',
      scheduleTime: editingAnchor.scheduleTime ?? '',
      reminderEnabled: Boolean(editingAnchor.reminderEnabled),
      category: editingAnchor.category ?? inferEssentialCategory(editingAnchor),
      subtasks: editingAnchor.subtasks ?? [],
    });
    setEditingAnchor(null);
  };

  const handleSaveTaskEdit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingTask || !editingTask.title.trim()) {
      return;
    }
    updateTask(editingTask.id, {
      title: editingTask.title.trim(),
      notes: editingTask.notes,
      dateIso: editingTask.dateIso,
      priority: editingTask.priority,
      category: editingTask.category ?? 'responsibilities',
      scheduleTime: editingTask.scheduleTime ?? '',
      reminderEnabled: Boolean(editingTask.reminderEnabled),
      recurrence: editingTask.recurrence ?? 'none',
      subtasks: editingTask.subtasks ?? [],
    });
    setEditingTask(null);
  };

  const handleCreateHabit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newHabitName.trim()) {
      return;
    }
    addHabit(newHabitName, newHabitCat);
    setNewHabitName('');
  };

  const toggleAnchorSubtaskInEditor = (subId: string) => {
    if (!editingAnchor) {
      return;
    }
    const next: TaskSubtask[] = (editingAnchor.subtasks ?? []).map((s) =>
      s.id === subId ? { ...s, completed: !s.completed } : s,
    );
    setEditingAnchor({ ...editingAnchor, subtasks: next });
  };

  const toggleTaskSubtaskInline = (task: PlannerTask, subId: string) => {
    const next = (task.subtasks ?? []).map((s) =>
      s.id === subId ? { ...s, completed: !s.completed } : s,
    );
    updateTask(task.id, { subtasks: next });
  };

  const toggleAnchorSubtaskInline = (item: DailyEssentialItem, subId: string) => {
    const next = (item.subtasks ?? []).map((s) =>
      s.id === subId ? { ...s, completed: !s.completed } : s,
    );
    updateEssential(item.id, { subtasks: next });
  };

  return (
    <main id="main-content" className={styles.page}>
      <AtmosphereBackdrop mood="navy" />

      <div className={styles.container}>
        <PageHeader
          eyebrow="A Gentle Daily Companion"
          title="Daily Planner"
          description="Five pinned daily anchors organised calmly across four life categories — with flexible tasks, water care, rest days, and 60 personal encouragement notes."
          accent="gold"
          action={
            <div className={styles.headerActions}>
              <button
                type="button"
                className={`${styles.todayBtn} ${isRestDay ? styles.restBtnActive : ''}`}
                onClick={() => toggleRestDay(selectedDate)}
                aria-pressed={isRestDay}
              >
                {isRestDay ? 'Rest Day Honoured' : 'Mark Rest Day'}
              </button>
              {onNavigate ? (
                <button
                  type="button"
                  className={styles.todayBtn}
                  onClick={() => onNavigate('goals')}
                >
                  Dreams & Goal Maker →
                </button>
              ) : null}
            </div>
          }
        />

        {/* Daily Progress Summary Strip */}
        <section className={`${styles.summaryStrip} liquid-glass`} aria-label="Daily progress summary">
          <div className={styles.summaryTop}>
            <div>
              <p className={styles.summaryEyebrow}>
                {selectedDate} {selectedDate === todayIso ? '· Today' : ''}
                {isRestDay ? ' · Rest Day' : ''}
              </p>
              <h2 className={styles.summaryHeading}>
                {dailyStats.done} of {dailyStats.total} completed ({dailyStats.percent}%)
              </h2>
              <p className={styles.metaHint}>
                Anchors: {dailyStats.anchorsDoneCount}/{pinnedAnchors.length}
                {dailyStats.skipped > 0 ? ` · ${dailyStats.skipped} skipped with grace` : ''}
                {` · ${dailyStats.remaining} open`}
                {` · Encouragement cycle: ${usedMsgCount}/60`}
              </p>
            </div>
            {dailyStats.percent >= 70 ? (
              <span className={styles.milestoneBadge}>
                <SunflowerGlyph size={16} />
                70% milestone reached
              </span>
            ) : null}
          </div>

          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={`${styles.progressFill} ${dailyStats.percent >= 70 ? styles.progressFillMilestone : ''}`}
              style={{ width: `${dailyStats.percent}%` }}
            />
          </div>
        </section>

        {/* Four Categories containing the Five Pinned Anchors + Custom Tasks */}
        <section className={styles.categoriesGrid} aria-label="Daily tasks by category">
          {PLANNER_CATEGORIES.map((cat) => {
            const catEssentials = state.dailyEssentialsConfig.filter(
              (item) => inferEssentialCategory(item) === cat.key,
            );
            const catTasks = dayTasks.filter((t) => inferTaskCategory(t) === cat.key);
            const isEmpty = catEssentials.length === 0 && catTasks.length === 0;

            return (
              <article key={cat.key} className={`${styles.categoryCard} liquid-glass`}>
                <div className={styles.categoryHead}>
                  <div>
                    <h2 className={styles.categoryTitle}>{cat.label}</h2>
                    <p className={styles.categorySub}>{cat.subtitle}</p>
                  </div>
                  <span className={styles.categoryCount}>
                    {catEssentials.length + catTasks.length}
                  </span>
                </div>

                {isEmpty ? (
                  <p className={styles.emptySmall}>No items scheduled in {cat.label} for this date.</p>
                ) : (
                  <ul className={styles.itemList}>
                    {catEssentials.map((item) => {
                      const done = completedEssIds.includes(item.id);
                      const skipped = skippedEssIds.includes(item.id);
                      return (
                        <li
                          key={item.id}
                          className={`${styles.itemRow} ${item.isPinnedAnchor ? styles.itemPinned : ''} ${skipped ? styles.itemSkipped : ''}`}
                        >
                          <div className={styles.itemMain}>
                            <button
                              type="button"
                              className={`${styles.checkCircle} ${done ? styles.checked : ''}`}
                              onClick={() => handleToggleEssential(item.id)}
                              aria-label={`${item.label}: ${done ? 'completed' : 'not completed'}`}
                              aria-pressed={done}
                            >
                              {done ? <CheckIcon size={12} /> : null}
                            </button>

                            <div className={styles.itemInfo}>
                              <div className={styles.itemTitleLine}>
                                {item.isPinnedAnchor ? (
                                  <span className={styles.pinBadge} title="Permanent pinned anchor">
                                    <PinIcon size={11} />
                                    Anchor
                                  </span>
                                ) : null}
                                <span
                                  className={`${styles.itemTitle} ${done ? styles.taskDone : ''} ${skipped ? styles.taskSkipped : ''}`}
                                >
                                  {item.label}
                                </span>
                              </div>
                              {item.description ? (
                                <p className={styles.itemDesc}>{item.description}</p>
                              ) : null}
                              <div className={styles.itemMetaRow}>
                                {item.scheduleTime ? (
                                  <span className={styles.metaChip}>
                                    <ClockIcon size={11} />
                                    {item.scheduleTime}
                                    {item.reminderEnabled ? ' · Reminder' : ''}
                                  </span>
                                ) : null}
                                {skipped ? (
                                  <span className={styles.graceChip}>Skipped with grace</span>
                                ) : null}
                                {item.hasPrayerShortcut && onNavigate ? (
                                  <button
                                    type="button"
                                    className={styles.shortcutBtn}
                                    onClick={() => onNavigate('worship')}
                                    title="Open prayer audio recordings"
                                  >
                                    <MusicIcon size={11} />
                                    Prayer Audio
                                  </button>
                                ) : null}
                              </div>

                              {(item.subtasks ?? []).length > 0 ? (
                                <ul className={styles.subtaskList}>
                                  {(item.subtasks ?? []).map((sub) => (
                                    <li key={sub.id}>
                                      <button
                                        type="button"
                                        className={styles.subtaskBtn}
                                        onClick={() => toggleAnchorSubtaskInline(item, sub.id)}
                                        aria-pressed={sub.completed}
                                      >
                                        <span
                                          className={`${styles.subCheck} ${sub.completed ? styles.subCheckDone : ''}`}
                                        />
                                        <span className={sub.completed ? styles.taskDone : ''}>
                                          {sub.title}
                                        </span>
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>
                          </div>

                          <div className={styles.rowActions}>
                            <button
                              type="button"
                              className={`${styles.miniBtn} ${skipped ? styles.miniBtnActive : ''}`}
                              onClick={() => toggleSkipEssential(selectedDate, item.id)}
                              title={skipped ? 'Unskip item' : 'Skip gently without guilt'}
                            >
                              {skipped ? 'Restore' : 'Skip'}
                            </button>
                            <button
                              type="button"
                              className={styles.miniIconBtn}
                              onClick={() => setEditingAnchor({ ...item, subtasks: [...(item.subtasks ?? [])] })}
                              aria-label={`Edit ${item.label}`}
                              title="Edit title, description, schedule, subtasks"
                            >
                              <EditIcon size={13} />
                            </button>
                            <button
                              type="button"
                              className={styles.miniIconBtn}
                              onClick={() => moveEssential(item.id, -1)}
                              aria-label={`Move ${item.label} up`}
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className={styles.miniIconBtn}
                              onClick={() => moveEssential(item.id, 1)}
                              aria-label={`Move ${item.label} down`}
                            >
                              ↓
                            </button>
                            {!item.isPinnedAnchor ? (
                              <button
                                type="button"
                                className={styles.deleteBtn}
                                onClick={() => removeEssential(item.id)}
                                aria-label={`Remove ${item.label}`}
                              >
                                <TrashIcon size={13} />
                              </button>
                            ) : null}
                          </div>
                        </li>
                      );
                    })}

                    {catTasks.map((task) => {
                      const done = isTaskDoneOnDate(task, selectedDate);
                      const skipped = isTaskSkippedOnDate(task, selectedDate);
                      const rec = task.recurrence ?? 'none';

                      return (
                        <li
                          key={task.id}
                          className={`${styles.itemRow} ${skipped ? styles.itemSkipped : ''}`}
                        >
                          <div className={styles.itemMain}>
                            <button
                              type="button"
                              className={`${styles.checkCircle} ${done ? styles.checked : ''}`}
                              onClick={() => handleToggleTask(task)}
                              aria-label={done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}
                              aria-pressed={done}
                            >
                              {done ? <CheckIcon size={12} /> : null}
                            </button>

                            <div className={styles.itemInfo}>
                              <span
                                className={`${styles.itemTitle} ${done ? styles.taskDone : ''} ${skipped ? styles.taskSkipped : ''}`}
                              >
                                {task.title}
                              </span>
                              {task.notes ? <p className={styles.itemDesc}>{task.notes}</p> : null}
                              <div className={styles.itemMetaRow}>
                                <span className={styles.metaChip}>{task.priority}</span>
                                {rec !== 'none' ? (
                                  <span className={styles.metaChip}>{RECURRENCE_LABELS[rec]}</span>
                                ) : null}
                                {task.scheduleTime ? (
                                  <span className={styles.metaChip}>
                                    <ClockIcon size={11} />
                                    {task.scheduleTime}
                                    {task.reminderEnabled ? ' · Reminder' : ''}
                                  </span>
                                ) : null}
                                {skipped ? (
                                  <span className={styles.graceChip}>Skipped with grace</span>
                                ) : null}
                              </div>

                              {(task.subtasks ?? []).length > 0 ? (
                                <ul className={styles.subtaskList}>
                                  {(task.subtasks ?? []).map((sub) => (
                                    <li key={sub.id}>
                                      <button
                                        type="button"
                                        className={styles.subtaskBtn}
                                        onClick={() => toggleTaskSubtaskInline(task, sub.id)}
                                        aria-pressed={sub.completed}
                                      >
                                        <span
                                          className={`${styles.subCheck} ${sub.completed ? styles.subCheckDone : ''}`}
                                        />
                                        <span className={sub.completed ? styles.taskDone : ''}>
                                          {sub.title}
                                        </span>
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>
                          </div>

                          <div className={styles.rowActions}>
                            <button
                              type="button"
                              className={`${styles.miniBtn} ${skipped ? styles.miniBtnActive : ''}`}
                              onClick={() => toggleSkipTask(task.id, selectedDate)}
                            >
                              {skipped ? 'Restore' : 'Skip'}
                            </button>
                            <button
                              type="button"
                              className={styles.miniIconBtn}
                              onClick={() => setEditingTask({ ...task, subtasks: [...(task.subtasks ?? [])] })}
                              aria-label={`Edit ${task.title}`}
                            >
                              <EditIcon size={13} />
                            </button>
                            <button
                              type="button"
                              className={styles.miniIconBtn}
                              onClick={() => duplicateTask(task.id, selectedDate)}
                              aria-label={`Duplicate ${task.title}`}
                              title="Duplicate task"
                            >
                              <CopyIcon size={13} />
                            </button>
                            <button
                              type="button"
                              className={styles.miniIconBtn}
                              onClick={() => moveTask(task.id, -1)}
                              aria-label={`Move ${task.title} up`}
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className={styles.miniIconBtn}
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
                              <TrashIcon size={13} />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            );
          })}
        </section>

        {/* Add Custom Task + Add Custom Daily Essential */}
        <section className={styles.composerGrid} aria-label="Create tasks and essentials">
          <form className={`${styles.panel} liquid-glass`} onSubmit={handleCreateTask}>
            <h2 className={styles.panelTitle}>Add a Custom or Recurring Task</h2>
            <div className={styles.formFieldsGrid}>
              <label className={styles.field}>
                <span>Task title</span>
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder={`Something thoughtful for ${selectedDate}…`}
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span>Category</span>
                <select
                  value={newTaskCategory}
                  onChange={(e) => setNewTaskCategory(e.target.value as PlannerCategory)}
                  className={styles.select}
                >
                  {PLANNER_CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Priority</span>
                <select
                  value={newTaskPriority}
                  onChange={(e) => setNewTaskPriority(e.target.value as TaskPriority)}
                  className={styles.select}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </label>
              <label className={styles.field}>
                <span>Recurrence</span>
                <select
                  value={newTaskRecurrence}
                  onChange={(e) => setNewTaskRecurrence(e.target.value as TaskRecurrence)}
                  className={styles.select}
                >
                  <option value="none">One-time</option>
                  <option value="daily">Every day</option>
                  <option value="weekdays">Weekdays</option>
                  <option value="weekly">Weekly</option>
                </select>
              </label>
              <label className={styles.field}>
                <span>Optional time / reminder</span>
                <input
                  type="time"
                  value={newTaskTime}
                  onChange={(e) => setNewTaskTime(e.target.value)}
                  className={styles.input}
                />
              </label>
              <label className={styles.checkToggle}>
                <input
                  type="checkbox"
                  checked={newTaskReminder}
                  onChange={(e) => setNewTaskReminder(e.target.checked)}
                />
                <span>Mark as gentle reminder</span>
              </label>
            </div>
            <label className={styles.field}>
              <span>Description or supporting notes (optional)</span>
              <input
                type="text"
                value={newTaskNotes}
                onChange={(e) => setNewTaskNotes(e.target.value)}
                placeholder="Keep it kind and doable…"
                className={styles.input}
              />
            </label>
            <button type="submit" className={styles.primaryBtn}>
              <PlusIcon size={15} />
              Add Task to {selectedDate}
            </button>
          </form>

          <div className={styles.sideColumn}>
            <article className={`${styles.eveningCard} paper-surface`} aria-live="polite">
              <div className={styles.eveningInner}>
                <div className={styles.eveningTop}>
                  <SunflowerGlyph size={22} />
                  <span className={styles.eveningTag}>
                    {isRestDay
                      ? 'Rest day'
                      : eveningMessage.tone === 'all-done'
                        ? 'Every step complete'
                        : eveningMessage.tone === 'celebrate'
                          ? '70%+ Celebration'
                          : 'End-of-day appreciation'}
                  </span>
                </div>
                <p className={styles.eveningMessage}>“{eveningMessage.message}”</p>
                <p className={styles.eveningFoot}>
                  Daily progress: {dailyStats.percent}% · Your worth never depends on perfection.
                </p>
              </div>
            </article>

            <form className={`${styles.panel} liquid-glass`} onSubmit={handleAddEssential}>
              <h3 className={styles.panelTitleSmall}>Add Another Daily Essential</h3>
              <div className={styles.inlineForm}>
                <input
                  type="text"
                  placeholder="e.g. Evening stretching…"
                  value={newEssentialLabel}
                  onChange={(e) => setNewEssentialLabel(e.target.value)}
                  className={styles.input}
                  aria-label="New daily essential label"
                />
                <select
                  value={newEssentialCategory}
                  onChange={(e) => setNewEssentialCategory(e.target.value as PlannerCategory)}
                  className={styles.select}
                  aria-label="New daily essential category"
                >
                  {PLANNER_CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <button type="submit" className={styles.primaryBtn}>
                  <PlusIcon size={14} />
                  Pin
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Calendar + Water Tracker + Weekly Overview */}
        <div className={styles.topGrid}>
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
                    className={`${styles.calDay} ${cell.iso === selectedDate ? styles.calSelected : ''} ${cell.iso === todayIso ? styles.calToday : ''} ${cell.isRest ? styles.calRest : ''}`}
                    onClick={() => setSelectedDate(cell.iso)}
                    aria-pressed={cell.iso === selectedDate}
                    aria-label={`${cell.iso}${cell.isRest ? ' (rest day)' : ''}${cell.hasActivity ? ' (has activity)' : ''}`}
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
                Optional end-of-day reflection · {selectedDate}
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

          <div className={styles.sideColumn}>
            {/* Water Intake Tracker */}
            <section className={`${styles.panel} liquid-glass`} aria-label="Daily water tracker">
              <div className={styles.panelHead}>
                <div>
                  <h2 className={styles.panelTitle}>Water Intake Tracker</h2>
                  <p className={styles.metaHint}>
                    {waterCount} of {waterGoal} glasses on {selectedDate}
                  </p>
                </div>
                <label className={styles.goalAdjust}>
                  <span>Target</span>
                  <input
                    type="number"
                    min="1"
                    max="16"
                    value={waterGoal}
                    onChange={(e) => setWaterGoal(Number(e.target.value) || 6)}
                    className={styles.numInput}
                    aria-label="Daily water glass target"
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
                Gentle hydration care saved per day — adjust your target freely to suit your body and schedule.
              </p>
            </section>

            {/* Weekly Progress Overview (7 days ending on selected date) */}
            <section className={`${styles.panel} liquid-glass`} aria-label="Weekly progress overview">
              <div className={styles.panelHead}>
                <div>
                  <h2 className={styles.panelTitle}>Weekly Progress Overview</h2>
                  <p className={styles.metaHint}>
                    Click any day to open it · zero streak penalties, just steady grace.
                  </p>
                </div>
              </div>

              <div className={styles.weekBars}>
                {weeklyOverview.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    className={`${styles.weekBarCol} ${d.iso === selectedDate ? styles.weekBarSelected : ''}`}
                    onClick={() => setSelectedDate(d.iso)}
                    aria-label={`${d.iso}: ${d.stats.percent}% done, ${d.water} glasses`}
                  >
                    <span className={styles.barTrack}>
                      <span
                        className={`${styles.barFill} ${d.isRest ? styles.barRest : ''}`}
                        style={{ height: `${Math.max(d.stats.percent, d.isRest ? 35 : 4)}%` }}
                      />
                    </span>
                    <span className={styles.barPct}>{d.isRest ? 'Rest' : `${d.stats.percent}%`}</span>
                    <span className={styles.barDay}>{d.shortLabel}</span>
                    <span className={styles.barDate}>{d.dayNum}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Achievement History & Gentle Habit Calendar */}
        <div className={styles.bottomGrid}>
          <section className={`${styles.panel} liquid-glass`} aria-label="Personal achievement history">
            <h2 className={styles.panelTitle}>Personal Achievement History</h2>
            {recentAchievements.length === 0 ? (
              <p className={styles.emptySmall}>
                Your quiet milestones — 70% days, five-anchor days, and completed goals — will be celebrated and kept here.
              </p>
            ) : (
              <ul className={styles.achievementList}>
                {recentAchievements.map((ach) => (
                  <li key={ach.id} className={styles.achievementItem}>
                    <SunflowerGlyph size={18} />
                    <div>
                      <p className={styles.achievementTitle}>{ach.title}</p>
                      <p className={styles.metaHint}>
                        {ach.dateIso} · {ach.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={`${styles.panel} liquid-glass`} aria-label="Optional gentle habits">
            <div className={styles.panelHead}>
              <div>
                <h2 className={styles.panelTitle}>Optional Self-Care Habits</h2>
                <p className={styles.metaHint}>Weekly rhythm: {weeklyHabitPercent}%</p>
              </div>
            </div>

            <div className={styles.habitScroll}>
              <table className={styles.habitTable}>
                <thead>
                  <tr>
                    <th scope="col">Habit</th>
                    {weekDays.map((d) => (
                      <th key={d.iso} scope="col" className={styles.dayCol}>
                        <span>{d.shortLabel[0]}</span>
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
      </div>

      {/* Edit Modal for Pinned Anchor / Essential */}
      <AnimatePresence>
        {editingAnchor ? (
          <motion.div
            key="edit-anchor-overlay"
            className={styles.modalOverlay}
            role="dialog"
            aria-modal="true"
            aria-label="Edit daily anchor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditingAnchor(null)}
          >
            <motion.form
              className={`${styles.modalCard} liquid-glass`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveAnchorEdit}
            >
              <h3 className={styles.modalTitle}>
                {editingAnchor.isPinnedAnchor ? 'Edit Pinned Anchor' : 'Edit Daily Essential'}
              </h3>
              <label className={styles.field}>
                <span>Title</span>
                <input
                  type="text"
                  required
                  value={editingAnchor.label}
                  onChange={(e) => setEditingAnchor({ ...editingAnchor, label: e.target.value })}
                  className={styles.input}
                />
              </label>
              <label className={styles.field}>
                <span>Description</span>
                <textarea
                  rows={2}
                  value={editingAnchor.description ?? ''}
                  onChange={(e) =>
                    setEditingAnchor({ ...editingAnchor, description: e.target.value })
                  }
                  className={styles.textarea}
                />
              </label>
              <div className={styles.formFieldsGrid}>
                <label className={styles.field}>
                  <span>Category</span>
                  <select
                    value={editingAnchor.category ?? inferEssentialCategory(editingAnchor)}
                    onChange={(e) =>
                      setEditingAnchor({
                        ...editingAnchor,
                        category: e.target.value as PlannerCategory,
                      })
                    }
                    className={styles.select}
                  >
                    {PLANNER_CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.field}>
                  <span>Schedule time</span>
                  <input
                    type="time"
                    value={editingAnchor.scheduleTime ?? ''}
                    onChange={(e) =>
                      setEditingAnchor({ ...editingAnchor, scheduleTime: e.target.value })
                    }
                    className={styles.input}
                  />
                </label>
              </div>
              <label className={styles.checkToggle}>
                <input
                  type="checkbox"
                  checked={Boolean(editingAnchor.reminderEnabled)}
                  onChange={(e) =>
                    setEditingAnchor({ ...editingAnchor, reminderEnabled: e.target.checked })
                  }
                />
                <span>Show gentle reminder indicator</span>
              </label>

              <div className={styles.subtaskEditor}>
                <p className={styles.subLabel}>Supporting subtasks</p>
                {(editingAnchor.subtasks ?? []).map((sub) => (
                  <div key={sub.id} className={styles.subtaskEditRow}>
                    <button
                      type="button"
                      className={styles.subtaskBtn}
                      onClick={() => toggleAnchorSubtaskInEditor(sub.id)}
                    >
                      <span className={`${styles.subCheck} ${sub.completed ? styles.subCheckDone : ''}`} />
                      <span>{sub.title}</span>
                    </button>
                    <button
                      type="button"
                      className={styles.deleteBtn}
                      onClick={() =>
                        setEditingAnchor({
                          ...editingAnchor,
                          subtasks: (editingAnchor.subtasks ?? []).filter((s) => s.id !== sub.id),
                        })
                      }
                    >
                      <TrashIcon size={12} />
                    </button>
                  </div>
                ))}
                <div className={styles.inlineForm}>
                  <input
                    type="text"
                    placeholder="Add a gentle subtask…"
                    value={newAnchorSubtask}
                    onChange={(e) => setNewAnchorSubtask(e.target.value)}
                    className={styles.input}
                  />
                  <button
                    type="button"
                    className={styles.todayBtn}
                    onClick={() => {
                      if (!newAnchorSubtask.trim()) {
                        return;
                      }
                      setEditingAnchor({
                        ...editingAnchor,
                        subtasks: [
                          ...(editingAnchor.subtasks ?? []),
                          { id: createId('sub'), title: newAnchorSubtask.trim(), completed: false },
                        ],
                      });
                      setNewAnchorSubtask('');
                    }}
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.primaryBtn}>
                  Save Changes
                </button>
                <button
                  type="button"
                  className={styles.todayBtn}
                  onClick={() => setEditingAnchor(null)}
                >
                  Cancel
                </button>
              </div>
            </motion.form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Edit Modal for Custom Task */}
      <AnimatePresence>
        {editingTask ? (
          <motion.div
            key="edit-task-overlay"
            className={styles.modalOverlay}
            role="dialog"
            aria-modal="true"
            aria-label="Edit task"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditingTask(null)}
          >
            <motion.form
              className={`${styles.modalCard} liquid-glass`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveTaskEdit}
            >
              <h3 className={styles.modalTitle}>Edit Task</h3>
              <label className={styles.field}>
                <span>Title</span>
                <input
                  type="text"
                  required
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                  className={styles.input}
                />
              </label>
              <div className={styles.formFieldsGrid}>
                <label className={styles.field}>
                  <span>Category</span>
                  <select
                    value={editingTask.category ?? 'responsibilities'}
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        category: e.target.value as PlannerCategory,
                      })
                    }
                    className={styles.select}
                  >
                    {PLANNER_CATEGORIES.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.field}>
                  <span>Date</span>
                  <input
                    type="date"
                    value={editingTask.dateIso}
                    onChange={(e) => setEditingTask({ ...editingTask, dateIso: e.target.value })}
                    className={styles.input}
                  />
                </label>
                <label className={styles.field}>
                  <span>Priority</span>
                  <select
                    value={editingTask.priority}
                    onChange={(e) =>
                      setEditingTask({ ...editingTask, priority: e.target.value as TaskPriority })
                    }
                    className={styles.select}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </label>
                <label className={styles.field}>
                  <span>Recurrence</span>
                  <select
                    value={editingTask.recurrence ?? 'none'}
                    onChange={(e) =>
                      setEditingTask({
                        ...editingTask,
                        recurrence: e.target.value as TaskRecurrence,
                      })
                    }
                    className={styles.select}
                  >
                    <option value="none">One-time</option>
                    <option value="daily">Daily</option>
                    <option value="weekdays">Weekdays</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </label>
                <label className={styles.field}>
                  <span>Time</span>
                  <input
                    type="time"
                    value={editingTask.scheduleTime ?? ''}
                    onChange={(e) =>
                      setEditingTask({ ...editingTask, scheduleTime: e.target.value })
                    }
                    className={styles.input}
                  />
                </label>
                <label className={styles.checkToggle}>
                  <input
                    type="checkbox"
                    checked={Boolean(editingTask.reminderEnabled)}
                    onChange={(e) =>
                      setEditingTask({ ...editingTask, reminderEnabled: e.target.checked })
                    }
                  />
                  <span>Gentle reminder</span>
                </label>
              </div>
              <label className={styles.field}>
                <span>Notes</span>
                <textarea
                  rows={2}
                  value={editingTask.notes}
                  onChange={(e) => setEditingTask({ ...editingTask, notes: e.target.value })}
                  className={styles.textarea}
                />
              </label>

              <div className={styles.subtaskEditor}>
                <p className={styles.subLabel}>Supporting subtasks</p>
                {(editingTask.subtasks ?? []).map((sub) => (
                  <div key={sub.id} className={styles.subtaskEditRow}>
                    <span>{sub.title}</span>
                    <button
                      type="button"
                      className={styles.deleteBtn}
                      onClick={() =>
                        setEditingTask({
                          ...editingTask,
                          subtasks: (editingTask.subtasks ?? []).filter((s) => s.id !== sub.id),
                        })
                      }
                    >
                      <TrashIcon size={12} />
                    </button>
                  </div>
                ))}
                <div className={styles.inlineForm}>
                  <input
                    type="text"
                    placeholder="Add subtask…"
                    value={newTaskSubtask}
                    onChange={(e) => setNewTaskSubtask(e.target.value)}
                    className={styles.input}
                  />
                  <button
                    type="button"
                    className={styles.todayBtn}
                    onClick={() => {
                      if (!newTaskSubtask.trim()) {
                        return;
                      }
                      setEditingTask({
                        ...editingTask,
                        subtasks: [
                          ...(editingTask.subtasks ?? []),
                          { id: createId('sub'), title: newTaskSubtask.trim(), completed: false },
                        ],
                      });
                      setNewTaskSubtask('');
                    }}
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.primaryBtn}>
                  Save Changes
                </button>
                <button
                  type="button"
                  className={styles.todayBtn}
                  onClick={() => setEditingTask(null)}
                >
                  Cancel
                </button>
              </div>
            </motion.form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
