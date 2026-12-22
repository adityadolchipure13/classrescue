import { useState } from "react";
import { undoLast } from "../lib/dayStore.js";
import { languages, writeNotices } from "../lib/notices.js";
import Notice from "./Notice.js";

export default function Notices({ day }) {
  const [language, setLanguage] = useState("en");
  const notices = writeNotices(day, language);
  if (!notices.length) return null;

  const earlier = writeNotices(undoLast(day), language).map((n) => n.text);
  const older = notices.filter((n) => earlier.includes(n.text));
  const fresh = notices.filter((n) => !earlier.includes(n.text));
  const show = (n) => <Notice key={n.text} to={n.to} text={n.text} language={language} />;

  return (
    <div className="notices">
      <div className="notices-head">
        <h2>{fresh.length ? "Notices to send now" : "Notices"}</h2>
        <div className="languages" role="group" aria-label="Notice language">
          {Object.entries(languages).map(([code, name]) => (
            <button key={code} lang={code} aria-pressed={code === language} onClick={() => setLanguage(code)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      {fresh.map(show)}
      {older.length > 0 && (
        <details>
          <summary>Notices from earlier fixes, no change ({older.length})</summary>
          <div className="notices">{older.map(show)}</div>
        </details>
      )}
    </div>
  );
}
