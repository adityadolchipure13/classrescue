import { cloneElement } from "react";
import { Html, Head, Main, NextScript } from "next/document";
import { startWhenNeeded } from "../lib/startWhenNeeded.js";

/** Downloads React quietly in the background, but does not run it yet. */
class QuietHead extends Head {
  getScripts(files) {
    const scripts = super.getScripts(files);
    if (process.env.NODE_ENV === "development") return scripts;
    return scripts.flatMap((script) => script.props.src ? [
      <link key={`get-${script.key}`} rel="prefetch" as="script" href={script.props.src} />,
      cloneElement(script, { type: "text/held", defer: false }),
    ] : script);
  }
}

export default function Document() {
  return (
    <Html lang="en-IN">
      <QuietHead>
        <link rel="icon" href="/assets/icon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#8e0203" />
      </QuietHead>
      <body>
        <Main />
        <NextScript />
        <script dangerouslySetInnerHTML={{ __html: `(${startWhenNeeded})()` }} />
      </body>
    </Html>
  );
}
