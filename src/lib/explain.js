import { periods, teachers, rooms, freeHours, lectures as original } from "./sampleDay.js";
import { findPeriod, findRoom, hasFreeHours, hoursLabel, isBlocked, nameOf } from "./availability.js";

const label = (periodId) => findPeriod(periodId).label;
const originalOf = (lecture) => original.find((l) => l.id === lecture.id);

const bookedBy = (field, resource, lecture, period, lectures) =>
  lectures.find(
    (l) => l[field] === resource && l.period === period && l.id !== lecture.id && !l.unfixed
  );

/** Why a teacher can or cannot take this lecture in a period. */
function teacherVerdict(teacher, lecture, period, { lectures, blocks }) {
  if (isBlocked(blocks, teacher, period)) return { free: false, why: "unavailable" };
  const busy = bookedBy("teacher", teacher, lecture, period, lectures);
  if (busy) return { free: false, why: `teaching ${busy.className} ${busy.subject}` };
  const home = originalOf(lecture);
  if (home.teacher === teacher && home.period === period) return { free: true, why: "own class" };
  if (!hasFreeHours(teacher, period)) return { free: false, why: `not free ${label(period)}` };
  return { free: true, why: `free ${hoursLabel(freeHours[teacher])}` };
}

/** Why a room can or cannot hold this lecture in a period. */
function roomVerdict(room, lecture, period, { lectures, blocks }) {
  if (isBlocked(blocks, room.id, period)) return { free: false, why: "unavailable" };
  if (lecture.needsLab && !room.isLab) return { free: false, why: "not a lab" };
  const busy = bookedBy("room", room.id, lecture, period, lectures);
  if (busy) return { free: false, why: `used by ${busy.className} ${busy.subject}` };
  const home = originalOf(lecture);
  if (home.room === room.id && home.period === period) return { free: true, why: "own room" };
  if (!hasFreeHours(room.id, period)) return { free: false, why: `not free ${label(period)}` };
  return { free: true, why: `free ${hoursLabel(freeHours[room.id])}` };
}

/** Every teacher and room we looked at for one step, with the verdict. */
export function whoWasChecked({ before, after }, plan) {
  const period = before.period;
  const list = [];
  if (after.teacher !== before.teacher || after.unfixed) {
    teachers.forEach((t) => list.push({ name: t, ...teacherVerdict(t, before, period, plan) }));
  }
  if (after.room !== before.room || after.unfixed) {
    rooms.forEach((r) => list.push({ name: r.name, ...roomVerdict(r, before, period, plan) }));
  }
  return { period: label(period), list };
}

function whyMoved({ before, after }, plan) {
  const reasons = [];
  if (isBlocked(plan.blocks, before.className, before.period)) {
    reasons.push(`${before.className} is not available at ${label(before.period)}.`);
  } else if (!rooms.some((r) => roomVerdict(r, before, before.period, plan).free)) {
    reasons.push(`No ${before.needsLab ? "lab" : "room"} is free at ${label(before.period)}.`);
  } else if (!teachers.some((t) => teacherVerdict(t, before, before.period, plan).free)) {
    reasons.push(`No teacher is free at ${label(before.period)}.`);
  }
  reasons.push(`${after.className} has no other lecture at ${label(after.period)}.`);
  return reasons;
}

/** Short sentences that say why the suggested change is possible. */
export function whyItWorks(step, plan) {
  const { before, after } = step;
  const moved = after.period !== before.period;
  const reasons = moved ? whyMoved(step, plan) : [];

  if (after.teacher !== before.teacher) {
    const others = plan.lectures.filter(
      (l) => l.teacher === after.teacher && l.id !== after.id && !l.unfixed
    ).length;
    const load = others ? `and has no class at ${label(after.period)}` : "and has no other class today";
    reasons.push(`${after.teacher} is free ${hoursLabel(freeHours[after.teacher])} ${load}.`);
  } else if (moved) {
    reasons.push(`${after.teacher} is also free at ${label(after.period)}, so the teacher stays the same.`);
  }

  if (after.room !== before.room) {
    const { name, isLab } = findRoom(after.room);
    const free = `${name} is free ${hoursLabel(freeHours[after.room])}`;
    if (after.needsLab) reasons.push(`${free}, and it is a lab.`);
    else if (isLab) reasons.push(`${free}. No classroom is free, so the lecture uses a lab.`);
    else reasons.push(`${free}.`);
  } else if (!moved) {
    reasons.push(`${nameOf(after.room)} is already booked for this class.`);
  }
  return reasons;
}

/** For a class that cannot be saved: what blocks each period it could have used. */
export function whyNotPossible({ after }, plan) {
  const home = originalOf(after);
  const earliest = findPeriod(home.period).start;

  return periods
    .filter((p) => p.start >= earliest)
    .map(({ id }) => {
      if (isBlocked(plan.blocks, after.className, id)) {
        return `${label(id)}: ${after.className} is not available.`;
      }
      const busy = bookedBy("className", after.className, after, id, plan.lectures);
      if (busy) return `${label(id)}: ${after.className} already has ${busy.subject}.`;
      const blockers = [];
      if (!teachers.some((t) => teacherVerdict(t, after, id, plan).free)) blockers.push("teacher");
      if (!rooms.some((r) => roomVerdict(r, after, id, plan).free)) {
        blockers.push(after.needsLab ? "lab" : "room");
      }
      return `${label(id)}: no ${blockers.join(" and no ") || "safe combination"} is free.`;
    });
}
