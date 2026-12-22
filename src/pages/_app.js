import { Mukta, Kalam } from "next/font/google";
import "../styles/base.css";
import "../styles/timetable.css";
import "../styles/desk.css";

const mukta = Mukta({ weight: ["400", "500", "700"], subsets: ["latin", "devanagari"], variable: "--font-text" });
const kalam = Kalam({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-pen" });

export default function App({ Component, pageProps }) {
  return (
    <div className={`${mukta.variable} ${kalam.variable} page`}>
      <Component {...pageProps} />
    </div>
  );
}
