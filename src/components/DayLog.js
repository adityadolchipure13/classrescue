import { describeChange } from "../lib/describe.js";

export default function DayLog({ day, onUndo, onStartAgain }) {
  if (!day.history.length) return null;

  return (
    <div className="log">
      <h2>Reported today</h2>
      <ol>
        {day.history.map(({ message, changes }, i) => (
          <li key={i}>
            {changes.map(describeChange).join(". ")}
            <span className="you-wrote">You wrote: {message}</span>
          </li>
        ))}
      </ol>
      <div className="actions">
        <button className="link" onClick={onUndo}>Undo the last one</button>
        <button className="link" onClick={onStartAgain}>Go back to the original timetable</button>
      </div>
    </div>
  );
}
