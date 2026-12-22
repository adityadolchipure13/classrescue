import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        <link rel="icon" href="/assets/icon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#1f3a68" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
