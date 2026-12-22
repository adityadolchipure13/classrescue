import Link from "next/link";
import Icon from "../components/Icon.js";
import Layout from "../components/Layout.js";
import LiveDemo from "../components/LiveDemo.js";
import NoticeText from "../components/NoticeText.js";
import Steps from "../components/Steps.js";
import { demoDay } from "../lib/demoDay.js";
import { languages, writeNotices } from "../lib/notices.js";

const situations = [
  { colour: "blue", message: "Patil sir is on leave after 11", result: "Deshmukh takes the SY-B class. Same time, same room." },
  { colour: "teal", message: "Lab 2 PCs are down today", result: "The DBMS Lab moves to Lab 1 at 12–1." },
  { colour: "orange", message: "Patil sir is on leave", result: "It asks you: from what time?" },
  { colour: "red", message: "Lab 1 and Lab 2 are both closed today", result: "It tells you plainly which class cannot be held." },
];

const places = [
  { colour: "navy", icon: "timetable", href: "/timetable", title: "Today's timetable", text: "For the coordinator. Report a problem, see the fix and accept it." },
  { colour: "teal", icon: "people", href: "/teachers", title: "Teachers and rooms", text: "See who and what is free in each period." },
  { colour: "marigold", icon: "notice", href: "/notices", title: "Notice board", text: "For students. The corrected timetable and today's notices, ready to print." },
];

// This page only shows information, so it is sent as plain HTML with no page script to download.
export const config = { unstable_runtimeJS: false };

export default function Welcome() {
  return (
    <Layout
      title="Fix today's timetable"
      description="ClassRescue helps RSCOE timetable coordinators repair the day when a teacher, room or lab is suddenly not available."
    >
      <section className="hero">
        <div className="wrap">
          <div className="hero-words">
            <h1>Teacher on leave? Fix the timetable before the bell.</h1>
            <p>
              Type what went wrong. ClassRescue finds a free teacher or room, checks for clashes and writes the
              notice for students.
            </p>
            <div className="actions">
              <Link className="button button-marigold" href="/timetable">
                Open today&apos;s timetable <Icon name="arrow" />
              </Link>
              <Link className="hero-link" href="/how-it-works" prefetch={false}>See how it works</Link>
            </div>
          </div>
          <LiveDemo />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>From problem to notice</h2>
          <Steps />
        </div>
      </section>

      <section className="band band-tint">
        <div className="wrap">
          <h2>Try one of these</h2>
          <p className="lead">Choose a message. It opens on the timetable, ready to send.</p>
          <ul className="situations">
            {situations.map(({ colour, message, result }) => (
              <li key={message}>
                <Link className={colour} prefetch={false} href={{ pathname: "/timetable", query: { try: message } }}>
                  <q>{message}</q>
                  <Icon name="arrow" />
                  <span>{result}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band promise">
        <div className="wrap">
          <h2>AI reads your message. It never picks the teacher.</h2>
          <div className="promise-parts">
            <div>
              <h3>What AI does</h3>
              <p>It turns “Patil sir 11 baje ke baad ghar ja rahe hai” into a name and a time. Nothing more.</p>
            </div>
            <div>
              <h3>What our code does</h3>
              <p>
                It tries every free teacher, room and period from your list and keeps the smallest change. A
                separate check then makes sure no teacher, class or room is booked twice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>The notice, in the language your class reads</h2>
          <div className="three-notices">
            {Object.entries(languages).map(([code, name]) => (
              <article key={code} className="bubble">
                <h3 lang={code}>{name}</h3>
                <NoticeText text={writeNotices(demoDay, code)[0].text} language={code} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-tint">
        <div className="wrap">
          <h2>Where do you want to go?</h2>
          <div className="places">
            {places.map(({ colour, icon, href, title, text }) => (
              <Link key={href} href={href} prefetch={false} className={`place ${colour}`}>
                <Icon name={icon} />
                <h3>{title}</h3>
                <p>{text}</p>
                <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
