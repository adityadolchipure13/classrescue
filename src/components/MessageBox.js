import { useState } from "react";
import { describeChange } from "../lib/describe.js";

const EXAMPLES = ["Patil sir is on leave after 11", "Lab 2 PCs are down today"];

export default function MessageBox({ stage, onSend }) {
  const [text, setText] = useState("");
  const isReading = stage.name === "reading";

  function submit(event) {
    event.preventDefault();
    if (!text.trim() || isReading) return;
    onSend(text.trim());
    setText("");
  }

  function sendOnEnter(event) {
    if (event.key === "Enter" && !event.shiftKey) submit(event);
  }

  if (stage.name === "plan") return null;

  return (
    <form className="message" onSubmit={submit}>
      <label htmlFor="message">What has gone wrong today?</label>
      <textarea
        id="message"
        rows={2}
        maxLength={300}
        placeholder="Type it as you would say it, in English, Hindi or Marathi"
        value={isReading ? stage.message : text}
        disabled={isReading}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={sendOnEnter}
      />
      <button className="button" disabled={isReading || !text.trim()}>
        {isReading ? "Reading your message…" : "Find a fix"}
      </button>
      {stage.name === "idle" && (
        <p className="examples">
          Try:{" "}
          {EXAMPLES.map((example) => (
            <button type="button" className="link" key={example} onClick={() => setText(example)}>
              {example}
            </button>
          ))}
        </p>
      )}
      {stage.name === "done" && !stage.plan.steps.length && (
        <p className="note" role="status">
          {stage.plan.changes.map(describeChange).join(". ")}. No class is affected, so the timetable stays the same.
        </p>
      )}
      {stage.name === "done" && stage.plan.steps.length > 0 && (
        <p className="note" role="status">The timetable is updated. Send the notices below.</p>
      )}
    </form>
  );
}
