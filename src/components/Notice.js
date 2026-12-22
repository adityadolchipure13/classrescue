import { useState } from "react";
import Icon from "./Icon.js";
import NoticeText from "./NoticeText.js";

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
      <NoticeText text={text} language={language} />
      <div className="actions">
        <a className="button button-whatsapp" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
          <Icon name="send" /> Send on WhatsApp
        </a>
        <button className="link" onClick={copy}>{copied ? "Copied" : "Copy text"}</button>
      </div>
    </article>
  );
}
