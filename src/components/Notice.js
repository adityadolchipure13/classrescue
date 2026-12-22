import { useState } from "react";

export default function Notice({ to, text, language }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <article className="notice">
      <h3>For {to}</h3>
      {/* WhatsApp shows *text* in bold, so show it the same way here. */}
      <p lang={language}>
        {text.split("*").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
      </p>
      <div className="actions">
        <a className="button button-light" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
          Send on WhatsApp
        </a>
        <button className="link" onClick={copy}>{copied ? "Copied" : "Copy text"}</button>
      </div>
    </article>
  );
}
