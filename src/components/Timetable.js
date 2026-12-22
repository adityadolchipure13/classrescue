import { classes, periods, lectures as original } from "../lib/sampleDay.js";
import LectureEntry from "./LectureEntry.js";

export default function Timetable({ lectures, affected }) {
  const pairs = lectures.map((now) => ({ now, planned: original.find((l) => l.id === now.id) }));

  return (
    <table className="timetable">
      <caption>Today's timetable</caption>
      <thead>
        <tr>
          <th scope="col">Time</th>
          {classes.map((name) => <th scope="col" key={name}>{name}</th>)}
        </tr>
      </thead>
      <tbody>
        {periods.map((period) => (
          <tr key={period.id}>
            <th scope="row">{period.label}</th>
            {classes.map((name) => {
              const entries = pairs.filter(
                ({ now, planned }) =>
                  now.className === name && [now.period, planned.period].includes(period.id)
              );
              return (
                <td key={name}>
                  {entries.map(({ now, planned }) => (
                    <LectureEntry
                      key={now.id}
                      now={now}
                      planned={planned}
                      period={period.id}
                      isAffected={affected.includes(now.id) && now.period === period.id}
                    />
                  ))}
                  {!entries.length && <span className="no-lecture">No lecture</span>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
