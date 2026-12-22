import { periods, teachers, rooms } from "../lib/sampleDay.js";
import { nameOf } from "../lib/availability.js";
import { statusOf } from "../lib/whoIsFree.js";

function Rows({ title, field, ids, day }) {
  return (
    <tbody>
      <tr><th scope="rowgroup" colSpan={periods.length + 1}>{title}</th></tr>
      {ids.map((id) => (
        <tr key={id}>
          <th scope="row">{nameOf(id)}</th>
          {periods.map((period) => {
            const { kind, text, subject } = statusOf(field, id, period.id, day);
            return (
              <td key={period.id}><span className={`is-${kind}`} data-subject={subject}>{text}</span></td>
            );
          })}
        </tr>
      ))}
    </tbody>
  );
}

export default function WhoIsFree({ day, title = "Who and what is free" }) {
  return (
    <table className="free-table">
      <caption>{title}</caption>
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
