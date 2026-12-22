import { blockLabel, findPeriod, nameOf } from "./availability.js";

/** "Patil is not available from 11" */
export function describeChange({ resource, change, from, to }) {
  const name = nameOf(resource);
  if (change === "available") return `${name} is available again`;
  return `${name} is not available ${blockLabel({ from, to })}`;
}

/** "SY-B DSA, 11–12" */
export const describeLecture = ({ className, subject, period }) =>
  `${className} ${subject}, ${findPeriod(period).label}`;

/** "Joshi, Room 302, 11–12" */
export const describePlace = ({ teacher, room, period }) =>
  `${teacher}, ${nameOf(room)}, ${findPeriod(period).label}`;
