import { findPeriod, nameOf } from "../lib/availability.js";
import Correction from "./Correction.js";

/** One lecture in the timetable, corrected by "pen" when it differs from the printed plan. */
export default function LectureEntry({ now, planned, period, isAffected }) {
  if (now.unfixed) {
    return (
      <div className="entry entry-unfixed">
        <strong><s>{planned.subject}</s></strong>
        <span>{planned.teacher}, {nameOf(planned.room)}</span>
        <b className="stamp">Not fixed</b>
      </div>
    );
  }

  const hasMoved = now.period !== planned.period;
  if (hasMoved && period === planned.period) {
    return (
      <div className="entry entry-gone">
        <strong><s>{planned.subject}</s></strong>
        <span><s>{planned.teacher}, {nameOf(planned.room)}</s></span>
        <span className="pen">Moved to {findPeriod(now.period).label}</span>
      </div>
    );
  }

  const isChanged = hasMoved || now.teacher !== planned.teacher || now.room !== planned.room;
  return (
    <div
      className={`entry ${isChanged ? "entry-changed" : ""} ${isAffected ? "entry-affected" : ""}`}
      data-subject={now.subject}
    >
      <strong>{now.subject}</strong>
      <span><Correction before={planned.teacher} after={now.teacher} /></span>
      <span><Correction before={nameOf(planned.room)} after={nameOf(now.room)} /></span>
      {hasMoved && <span className="pen">Was {findPeriod(planned.period).label}</span>}
      {isAffected && <b className="affected-label">Affected</b>}
    </div>
  );
}
