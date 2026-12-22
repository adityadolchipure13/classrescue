import { teachers, rooms, periods } from "./sampleDay.js";
import { nameOf } from "./availability.js";

const labs = rooms.filter((r) => r.isLab).map((r) => r.id);
const TIME_ANSWERS = ["Whole day", ...periods.slice(1).map((p) => `After ${p.label.split("–")[0]}`)];

const ask = (question, options = []) => ({ status: "ask", question, options });

/**
 * Decide what to do with a reading: act on it, or ask the coordinator.
 * The app never guesses a missing name or time.
 */
export function nextStep(reading) {
  if (reading.isOtherDay) {
    return ask("ClassRescue fixes today's timetable only. What is the problem today?");
  }
  if (reading.unknown.length) {
    const isRoom = /room|lab|\d/i.test(reading.unknown[0]);
    return ask(
      `“${reading.unknown[0]}” is not in today's timetable. Which ${isRoom ? "room" : "teacher"} do you mean?`,
      isRoom ? rooms.map((r) => r.name) : teachers
    );
  }
  if (reading.vagueLab) return ask("Which lab has the problem?", labs);
  if (!reading.isProblem || !reading.items.length) {
    return ask("Who or what is not available? Please name the teacher or room, and the time.");
  }
  const timeless = reading.items.find((i) => !i.hasTime);
  if (timeless) {
    return ask(`From what time is ${nameOf(timeless.resource)} not available?`, TIME_ANSWERS);
  }
  const backwards = reading.items.find((i) => i.from !== null && i.to !== null && i.from >= i.to);
  if (backwards) return ask(`Please check the time for ${nameOf(backwards.resource)}. When does it start?`, TIME_ANSWERS);

  return {
    status: "ready",
    changes: reading.items.map(({ resource, change, from, to }) => ({ resource, change, from, to })),
  };
}
