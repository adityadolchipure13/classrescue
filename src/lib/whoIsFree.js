import { rooms, teachers } from "./sampleDay.js";
import { hasFreeHours, isBlocked } from "./availability.js";

/** What a teacher or room is doing in a period: away, busy, free or none. */
export function statusOf(field, id, period, { lectures, blocks }) {
  if (isBlocked(blocks, id, period)) return { kind: "away", text: "Not available" };
  const lecture = lectures.find((l) => l[field] === id && l.period === period && !l.unfixed);
  if (lecture) return { kind: "busy", text: `${lecture.className} ${lecture.subject}`, subject: lecture.subject };
  return hasFreeHours(id, period) ? { kind: "free", text: "Free" } : { kind: "none", text: "–" };
}

/** Everyone and everything that can take a class in this period. */
export function freeIn(period, day) {
  const isFree = (field, id) => statusOf(field, id, period, day).kind === "free";
  return {
    teachers: teachers.filter((name) => isFree("teacher", name)),
    rooms: rooms.filter((r) => !r.isLab && isFree("room", r.id)).map((r) => r.name),
    labs: rooms.filter((r) => r.isLab && isFree("room", r.id)).map((r) => r.name),
  };
}
