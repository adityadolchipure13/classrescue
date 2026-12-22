import Icon from "./Icon.js";

const steps = [
  { icon: "type", colour: "blue", title: "You type the problem", text: "In your own words, in English, Hindi or Marathi." },
  { icon: "read", colour: "orange", title: "AI reads it", text: "Who is not available, and from what time. If it is not clear, it asks you." },
  { icon: "search", colour: "teal", title: "Our code finds the fix", text: "A free teacher or room, at the same time if possible." },
  { icon: "check", colour: "green", title: "You say yes", text: "It checks for clashes first. Nothing changes until you accept." },
  { icon: "send", colour: "red", title: "Notices are ready", text: "Send them to the class on WhatsApp, or print them." },
];

export default function Steps() {
  return (
    <ol className="flow">
      {steps.map(({ icon, colour, title, text }) => (
        <li key={title}>
          <span className={`disc ${colour}`}><Icon name={icon} /></span>
          <h3>{title}</h3>
          <p>{text}</p>
          <svg className="flow-arrow" viewBox="0 0 80 40" aria-hidden="true">
            <path pathLength="1" d="M4 26C22 6 50 6 72 22" />
            <path pathLength="1" d="M58 22l15 1 1-15" />
          </svg>
        </li>
      ))}
    </ol>
  );
}
