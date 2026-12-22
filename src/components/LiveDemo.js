import { useState } from "react";
import { demoDay, demoMessage } from "../lib/demoDay.js";
import Icon from "./Icon.js";
import Timetable from "./Timetable.js";

// The welcome page has no React in the browser, so these few lines restart the animation there.
const replay = `document.addEventListener("click",function(e){var b=e.target.closest(".demo .link");if(b){var d=b.closest(".demo"),c=d.cloneNode(true);d.replaceWith(c);c.querySelector(".link").focus()}})`;

/** Plays one real repair: the message, the correction, then the clash check. */
export default function LiveDemo() {
  const [plays, setPlays] = useState(0);

  return (
    <>
    <figure className="demo" key={plays}>
      <figcaption className="demo-message"><span>{demoMessage}</span></figcaption>
      <Timetable lectures={demoDay.lectures} affected={[]} />
      <div className="demo-end">
        <p className="demo-check"><Icon name="check" />No clash found</p>
        <button className="link" onClick={() => setPlays(plays + 1)}>Play again</button>
      </div>
    </figure>
    <script dangerouslySetInnerHTML={{ __html: replay }} />
    </>
  );
}
