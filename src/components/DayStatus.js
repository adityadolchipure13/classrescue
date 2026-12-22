import { isChanged } from "../lib/repair.js";

/** Four numbers that say how the day is going. */
export default function DayStatus({ day }) {
  const lost = day.lectures.filter((l) => l.unfixed).length;
  const changed = day.lectures.filter(isChanged).length - lost;
  const numbers = [
    { value: day.lectures.length - lost, label: "classes going ahead", colour: "green" },
    { value: changed, label: "changed today", colour: "marigold" },
    { value: lost, label: "cannot be held", colour: "red" },
    { value: day.history.length, label: "problems reported", colour: "navy" },
  ];

  return (
    <dl className="day-status">
      {numbers.map(({ value, label, colour }) => (
        <div key={label} className={colour}>
          <dt>{label}</dt>
          <dd key={value}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
