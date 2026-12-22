import { useState } from "react";

/** Shown when the message is unclear. Answers are added to the first message. */
export default function QuestionBox({ stage, onAnswer, onCancel }) {
  const [text, setText] = useState("");
  const answer = (value) => onAnswer(stage.message, [...stage.answers, value]);
  // With no options there was nothing usable in the message, so take a fresh one.
  const isFresh = !stage.options.length;

  function submit(event) {
    event.preventDefault();
    if (!text.trim()) return;
    if (isFresh) onAnswer(text.trim());
    else answer(text.trim());
    setText("");
  }

  return (
    <form className="message question" onSubmit={submit}>
      <p className="you-wrote">You wrote: {[stage.message, ...stage.answers].join(". ")}</p>
      <label htmlFor="answer">{stage.question}</label>
      {!isFresh && (
        <div className="options">
          {stage.options.map((option) => (
            <button type="button" className="button button-light" key={option} onClick={() => answer(option)}>
              {option}
            </button>
          ))}
        </div>
      )}
      <input
        id="answer"
        type="text"
        maxLength={300}
        autoFocus
        autoComplete="off"
        placeholder={isFresh ? "For example: Joshi madam is on leave from 12" : "Or type your answer"}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="actions">
        <button className="button" disabled={!text.trim()}>Continue</button>
        <button type="button" className="link" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
