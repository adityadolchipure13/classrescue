import { isBlocked, canUse, findRoom, findPeriod } from "./availability.js";
import { lectures as original } from "./sampleDay.js";

const RESOURCES = [
  ["teacher", "has two classes"],
  ["className", "has two lectures"],
  ["room", "has two classes"],
];

/**
 * Independent check of a finished timetable. It does not trust the solver or the AI:
 * it re-reads every lecture and returns a list of problems (empty means safe).
 */
export function findProblems(lectures, blocks) {
  const active = lectures.filter((l) => !l.unfixed);
  const problems = [];

  active.forEach((lecture, i) => {
    for (const other of active.slice(i + 1)) {
      if (other.period !== lecture.period) continue;
      for (const [field, message] of RESOURCES) {
        if (lecture[field] === other[field]) {
          problems.push(`${lecture[field]} ${message} at ${findPeriod(lecture.period).label}`);
        }
      }
    }

    const booked = original.find((l) => l.id === lecture.id);
    for (const field of ["teacher", "room"]) {
      const bookedPeriod = booked[field] === lecture[field] ? booked.period : null;
      if (!canUse(blocks, lecture[field], lecture.period, bookedPeriod)) {
        problems.push(`${lecture[field]} is not available at ${findPeriod(lecture.period).label}`);
      }
    }
    if (isBlocked(blocks, lecture.className, lecture.period)) {
      problems.push(`${lecture.className} is not available at ${findPeriod(lecture.period).label}`);
    }
    if (lecture.needsLab && !findRoom(lecture.room).isLab) {
      problems.push(`${lecture.subject} needs a lab, not ${lecture.room}`);
    }
  });

  return problems;
}
