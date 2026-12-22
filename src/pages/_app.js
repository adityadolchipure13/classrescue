import { Baloo_2, Kalam, Mukta } from "next/font/google";
import { RescueDay, useRescueDay } from "../lib/useRescueDay.js";
import "../styles/base.css";
import "../styles/layout.css";
import "../styles/timetable.css";
import "../styles/desk.css";
import "../styles/welcome.css";
import "../styles/pages.css";

// Only Latin letters load first. Devanagari loads when a page shows it.
const baloo = Baloo_2({ subsets: ["latin"], variable: "--font-title" });
const mukta = Mukta({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--font-text" });
const kalam = Kalam({ weight: "700", subsets: ["latin"], variable: "--font-pen" });

export default function App({ Component, pageProps }) {
  return (
    <RescueDay.Provider value={useRescueDay()}>
      <div className={`${baloo.variable} ${mukta.variable} ${kalam.variable} page`}>
        <Component {...pageProps} />
      </div>
    </RescueDay.Provider>
  );
}
