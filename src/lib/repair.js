import { periods, teachers, rooms, lectures as original } from "./sampleDay.js";
import { canUse, isBlocked, findRoom, findPeriod } from "./availability.js";
import { findProblems } from "./clashCheck.js";

// Lower total cost wins. The gaps between the numbers set the priorities:
// save every class > keep earlier fixes > keep the time > keep teacher and room.
const COST = {
  unfixed: 1000,
  disturbEarlierFix: 100,
  lectureInLab: 60,
  movePerPeriod: 40,
  newTeacher: 10,
  newRoom: 10,
  otherClassToday: 2,
};

const originalOf = (lecture) => original.find((l) => l.id === lecture.id);

const samePlace = (a, b) =>
  a.period === b.period && a.teacher === b.teacher && a.room === b.room;

export const isChanged = (lecture) =>
  Boolean(lecture.unfixed) || !samePlace(lecture, originalOf(lecture));

const clashesWith = (a, b) =>
  a.period === b.period &&
  (a.teacher === b.teacher || a.room === b.room || a.className === b.className);

const isHit = (lecture, blocks) =>
  [lecture.teacher, lecture.room, lecture.className].some((resource) =>
    isBlocked(blocks, resource, lecture.period)
  );

/** Add new reports to the known ones. "Available again" shortens or removes a report. */
function mergeBlocks(blocks, changes) {
  return changes.reduce((list, { resource, change, from, to }) => {
    if (change === "unavailable") return [...list, { resource, from, to }];
    return list
      .map((b) => (b.resource === resource && from !== null ? { ...b, to: from } : b))
      .filter((b) => b.resource !== resource || (from !== null && (b.from ?? 0) < from));
  }, blocks);
}

/** Every place this lecture could go, looking at one lecture alone. */
function optionsFor(lecture, blocks) {
  const home = originalOf(lecture);
  const earliest = findPeriod(home.period).start;
  const options = [];

  for (const { id: period, start } of periods) {
    // A class can move later but never earlier: students may not have arrived.
    if (start < earliest || isBlocked(blocks, lecture.className, period)) continue;
    for (const teacher of teachers) {
      if (!canUse(blocks, teacher, period, teacher === home.teacher ? home.period : null)) continue;
      for (const room of rooms) {
        if (lecture.needsLab && !room.isLab) continue;
        if (!canUse(blocks, room.id, period, room.id === home.room ? home.period : null)) continue;
        options.push({ ...lecture, period, teacher, room: room.id, unfixed: false });
      }
    }
  }
  return options;
}

function costOf(option, current, placed, isEarlierFix) {
  const distance = Math.abs(findPeriod(option.period).start - findPeriod(current.period).start);
  let cost = distance * COST.movePerPeriod;
  if (option.teacher !== current.teacher) cost += COST.newTeacher;
  if (option.room !== current.room) cost += COST.newRoom;
  if (!option.needsLab && findRoom(option.room).isLab) cost += COST.lectureInLab;
  if (isEarlierFix && !samePlace(option, current)) cost += COST.disturbEarlierFix;
  cost += placed.filter((l) => l.teacher === option.teacher).length * COST.otherClassToday;
  return cost;
}

/** Try every combination and keep the cheapest one that has no clash. */
function findBestPlan(movable, locked, blocks, choices, earlierFixIds) {
  let best = { cost: Infinity, placed: [] };

  const place = (index, placed, cost) => {
    if (cost >= best.cost) return;
    if (index === movable.length) {
      best = { cost, placed };
      return;
    }
    const current = movable[index];
    const chosen = choices[current.id];
    optionsFor(current, blocks)
      .filter((option) => !chosen || samePlace(option, chosen))
      .filter((option) => !placed.some((other) => !other.unfixed && clashesWith(option, other)))
      .map((option) => ({
        option,
        cost: costOf(option, current, placed, earlierFixIds.has(current.id)),
      }))
      .sort((a, b) => a.cost - b.cost)
      .forEach((next) => place(index + 1, [...placed, next.option], cost + next.cost));

    place(index + 1, [...placed, { ...current, unfixed: true }], cost + COST.unfixed);
  };

  place(0, locked, 0);
  return best.placed;
}

/** Other safe choices: same time, with a different teacher or room in place of the new one. */
function otherChoices({ before, after }, lectures, blocks) {
  const swapped = ["teacher", "room"].filter((field) => after[field] !== before[field]);
  return optionsFor(after, blocks).filter((option) => {
    const differs = ["teacher", "room"].filter((field) => option[field] !== after[field]);
    return (
      option.period === after.period &&
      differs.length === 1 &&
      swapped.includes(differs[0]) &&
      !lectures.some((l) => l.id !== after.id && !l.unfixed && clashesWith(option, l))
    );
  });
}

/**
 * Work out the new timetable after some changes in availability.
 * `choices` holds options the coordinator picked instead of our suggestion.
 */
export function planRepair(day, changes, choices = {}) {
  const blocks = mergeBlocks(day.blocks, changes);
  const broken = day.lectures.filter((l) => l.unfixed || isHit(l, blocks));
  const earlierFixes = day.lectures.filter((l) => isChanged(l) && !broken.includes(l));
  const locked = day.lectures.filter((l) => !isChanged(l) && !broken.includes(l));

  const placed = findBestPlan(
    [...broken, ...earlierFixes],
    locked,
    blocks,
    choices,
    new Set(earlierFixes.map((l) => l.id))
  );
  const lectures = day.lectures.map((l) => placed.find((p) => p.id === l.id));

  const steps = day.lectures
    .map((before, i) => ({ before, after: lectures[i] }))
    .filter(({ before, after }) => broken.includes(before) || !samePlace(before, after))
    .map(({ before, after }) => ({
      before,
      after,
      brokeEarlierFix: isChanged(before) && !before.unfixed,
      wasHit: broken.includes(before) && !before.unfixed,
      others: after.unfixed ? [] : otherChoices({ before, after }, lectures, blocks),
    }));

  return {
    changes,
    blocks,
    lectures,
    steps,
    keptFixes: earlierFixes.filter((l) => steps.every((s) => s.before !== l)),
    problems: findProblems(lectures, blocks),
  };
}
