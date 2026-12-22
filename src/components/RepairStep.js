import { describeLecture, describePlace } from "../lib/describe.js";
import { findPeriod, nameOf } from "../lib/availability.js";
import { whoWasChecked, whyItWorks, whyNotPossible } from "../lib/explain.js";
import Correction from "./Correction.js";

export default function RepairStep({ step, plan, onChoose }) {
  const { before, after, brokeEarlierFix, wasHit, others } = step;
  const reasons = after.unfixed ? whyNotPossible(step, plan) : whyItWorks(step, plan);
  const checked = whoWasChecked(step, plan);

  return (
    <li className={`step ${after.unfixed ? "step-unfixed" : ""}`}>
      <h3>{describeLecture(before)}</h3>

      {brokeEarlierFix && (
        <p className="broke">
          {wasHit
            ? `The earlier fix (${describePlace(before)}) no longer works. ${after.unfixed ? "" : "Repaired below."}`
            : `The earlier fix (${describePlace(before)}) has to change so that another class can be saved.`}
        </p>
      )}

      {after.unfixed ? (
        <p className="result">No solution. {before.className} {before.subject} cannot be held today.</p>
      ) : (
        <dl className="result">
          <div><dt>Teacher</dt><dd><Correction before={before.teacher} after={after.teacher} /></dd></div>
          <div><dt>Room</dt><dd><Correction before={nameOf(before.room)} after={nameOf(after.room)} /></dd></div>
          <div>
            <dt>Time</dt>
            <dd><Correction before={findPeriod(before.period).label} after={findPeriod(after.period).label} /></dd>
          </div>
        </dl>
      )}

      <h4>{after.unfixed ? "Why it cannot be fixed" : "Why this works"}</h4>
      <ul>{reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>

      {checked.list.length > 0 && (
        <details>
          <summary>See everyone who was checked for {checked.period}</summary>
          <ul className="checked">
            {checked.list.map(({ name, free, why }) => (
              <li key={name} className={free ? "is-free" : ""}><span>{name}</span> {why}</li>
            ))}
          </ul>
        </details>
      )}

      {others.length > 0 && (
        <div className="others">
          <h4>Or choose instead</h4>
          <div className="options">
            {others.map((option) => (
              <button className="button button-light" key={describePlace(option)} onClick={() => onChoose(option)}>
                {describePlace(option)}
              </button>
            ))}
          </div>
        </div>
      )}
    </li>
  );
}
