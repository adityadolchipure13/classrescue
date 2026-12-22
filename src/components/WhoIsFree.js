import { periods, teachers, rooms } from "../lib/sampleDay.js";
import { hasFreeHours, isBlocked, nameOf } from "../lib/availability.js";

function statusOf(field, id, period, { lectures, blocks }) {
  if (isBlocked(blocks, id, period)) return ["away", "Not available"];
  const lecture = lectures.find((l) => l[field] === id && l.period === period && !l.unfixed);
  if (lecture) return ["busy", `${lecture.className} ${lecture.subject}`];
  return hasFreeHours(id, period) ? ["free", "Free"] : ["none", "–"];
}

function Rows({ title, field, ids, day }) {
  return (
    <tbody>
      <tr><th scope="rowgroup" colSpan={periods.length + 1}>{title}</th></tr>
      {ids.map((id) => (
        <tr key={id}>
          <th scope="row">{nameOf(id)}</th>
          {periods.map((period) => {
            const [kind, text] = statusOf(field, id, period.id, day);
            return <td key={period.id} className={`is-${kind}`}>{text}</td>;
          })}
        </tr>
      ))}
    </tbody>
  );
}

export default function WhoIsFree({ day }) {
  return (
    <table className="free-table">
      <caption>Who and what is free</caption>
      <thead>
        <tr>
          <th scope="col"><span className="only-read">Name</span></th>
          {periods.map((p) => <th scope="col" key={p.id}>{p.label}</th>)}
        </tr>
      </thead>
      <Rows title="Teachers" field="teacher" ids={teachers} day={day} />
      <Rows title="Rooms and labs" field="room" ids={rooms.map((r) => r.id)} day={day} />
    </table>
  );
}
