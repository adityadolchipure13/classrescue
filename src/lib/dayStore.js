import { lectures } from "./sampleDay.js";

// Raise the number when the saved shape changes, so old data is ignored.
const KEY = "classrescue-day-1";
const today = () => new Date().toDateString();

export const newDay = () => ({ lectures, blocks: [], history: [] });

const isSame = (a, b) =>
  a.period === b.period &&
  a.teacher === b.teacher &&
  a.room === b.room &&
  Boolean(a.unfixed) === Boolean(b.unfixed);

/** Make a plan the current timetable. Each entry in `history` can be undone. */
export function applyPlan(day, plan, message) {
  if (plan.problems.length) throw new Error("A timetable with clashes cannot be saved.");
  return {
    lectures: plan.lectures.map((lecture, i) => {
      const before = day.lectures[i];
      const revision = (before.revision ?? 0) + (isSame(before, lecture) ? 0 : 1);
      return { ...lecture, revision };
    }),
    blocks: plan.blocks,
    history: [...day.history, { message, changes: plan.changes, lectures: day.lectures, blocks: day.blocks }],
  };
}

export function undoLast(day) {
  const { lectures: previous, blocks } = day.history.at(-1);
  return { lectures: previous, blocks, history: day.history.slice(0, -1) };
}

/** The day is kept in this browser and starts fresh every morning. */
export function saveDay(day) {
  localStorage.setItem(KEY, JSON.stringify({ date: today(), day }));
}

export function loadDay() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved?.date === today() ? saved.day : null;
  } catch {
    return null;
  }
}
