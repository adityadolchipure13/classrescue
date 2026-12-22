import { periods, rooms, freeHours } from "./sampleDay.js";

export const findPeriod = (id) => periods.find((p) => p.id === id);
export const findRoom = (id) => rooms.find((r) => r.id === id);
export const nameOf = (resource) => findRoom(resource)?.name ?? resource;

const hourLabel = (hour) => {
  const whole = Math.floor(hour);
  const minutes = Math.round((hour - whole) * 60);
  const clock = whole > 12 ? whole - 12 : whole;
  return minutes ? `${clock}:${String(minutes).padStart(2, "0")}` : `${clock}`;
};

export const hoursLabel = ([from, to]) => `${hourLabel(from)}–${hourLabel(to)}`;

/** "the whole day", "from 11", "until 12" or "11–12" */
export function blockLabel({ from, to }) {
  if (from === null && to === null) return "the whole day";
  if (to === null) return `from ${hourLabel(from)}`;
  if (from === null) return `until ${hourLabel(to)}`;
  return hoursLabel([from, to]);
}

/** Is this teacher, room or class reported unavailable during the period? */
export function isBlocked(blocks, resource, periodId) {
  const { start, end } = findPeriod(periodId);
  return blocks.some(
    (b) => b.resource === resource && (b.from ?? 0) < end && (b.to ?? 24) > start
  );
}

/** Does the free-period table allow extra work in this period? */
export function hasFreeHours(resource, periodId) {
  const hours = freeHours[resource];
  const { start, end } = findPeriod(periodId);
  return Boolean(hours) && hours[0] <= start && hours[1] >= end;
}

/** A teacher or room may be used where the original timetable put it, or in its free hours. */
export function canUse(blocks, resource, periodId, bookedPeriod) {
  if (isBlocked(blocks, resource, periodId)) return false;
  return periodId === bookedPeriod || hasFreeHours(resource, periodId);
}
