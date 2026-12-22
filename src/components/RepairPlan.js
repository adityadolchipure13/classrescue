import { useEffect, useRef } from "react";
import { describeChange, describePlace } from "../lib/describe.js";
import Icon from "./Icon.js";
import RepairStep from "./RepairStep.js";

export default function RepairPlan({ stage, onChoose, onAccept, onCancel }) {
  const { plan, message, readBy } = stage;
  const heading = useRef(null);
  useEffect(() => heading.current.focus(), [message]);

  const count = plan.steps.filter((s) => s.wasHit).length;
  const canFixAny = plan.steps.some((s) => !s.after.unfixed);

  return (
    <div className="plan">
      <p className="you-wrote">You wrote: {message}</p>
      <h2 ref={heading} tabIndex={-1}>
        {count === 0 ? "A class can now be fixed" : `${count} ${count === 1 ? "class is" : "classes are"} affected`}
      </h2>
      <p>
        {plan.changes.map(describeChange).join(". ")}.
        {readBy === "rules" && " (Read without AI. Please check that this is what you meant.)"}
      </p>

      <ol className="steps">
        {plan.steps.map((step) => (
          <RepairStep key={step.before.id} step={step} plan={plan} onChoose={onChoose} />
        ))}
      </ol>

      {plan.keptFixes.map((lecture) => (
        <p className="kept" key={lecture.id}>
          Earlier fix still works: {lecture.className} {lecture.subject} with {describePlace(lecture)}.
        </p>
      ))}

      <p className={plan.problems.length ? "check check-failed" : "check"}>
        {!plan.problems.length && <Icon name="check" />}
        {plan.problems.length
          ? `Clash found: ${plan.problems.join("; ")}. This plan cannot be used.`
          : "Clash check passed: no teacher, class or room is booked twice."}
      </p>

      <div className="actions">
        <button className="button" onClick={onAccept} disabled={plan.problems.length > 0}>
          {canFixAny ? "Update the timetable" : "Mark it on the timetable"}
        </button>
        <button className="link" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
