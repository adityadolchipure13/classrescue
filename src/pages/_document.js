import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        <link rel="icon" href="/assets/icon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#8e0203" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
