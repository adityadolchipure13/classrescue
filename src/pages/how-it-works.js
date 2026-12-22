import Link from "next/link";
import Icon from "../components/Icon.js";
import Layout from "../components/Layout.js";
import PageTitle from "../components/PageTitle.js";
import Steps from "../components/Steps.js";

const order = [
  ["Save every class", "If a class can be held today, it will be."],
  ["Keep earlier fixes", "Students have already been told, so it does not change them again without need."],
  ["Keep the same time", "A class moves to another period only when nothing is free at its own time."],
  ["Keep the same teacher and room", "Only what is not available gets replaced."],
  ["Share the load", "If two teachers are free, the one with fewer classes today is chosen."],
];

const questions = [
  ["Can it change the timetable without asking me?", "No. You see the fix and the reason first. The timetable changes only when you accept, and you can undo it."],
  ["What if a second problem comes later?", "It works from the updated timetable. It tells you if the earlier fix still works. If it does not, it repairs that too."],
  ["What if nobody is free?", "It says so, names the class and shows who was checked. It never makes up a teacher or a room."],
  ["What if the internet AI is slow or down?", "A simple built-in reader takes over and the screen tells you to check what it understood. The fix and the clash check do not need AI."],
  ["Can I use a lab for a normal lecture?", "Only when no classroom can be used. A lab session is always given a lab."],
  ["Where is the timetable kept?", "In this browser, on this computer. It starts fresh every morning. There is no login and no student data."],
];

// This page only shows information, so it is sent as plain HTML with no page script to download.
export const config = { unstable_runtimeJS: false };

export default function HowItWorks() {
  return (
    <Layout title="How it works" description="How ClassRescue reads a message, finds a free teacher or room and checks the timetable for clashes.">
      <PageTitle colour="navy" icon="route" title="How it works">
        AI understands your message. Our own code finds the fix and proves there is no clash.
      </PageTitle>

      <section className="band">
        <div className="wrap">
          <h2 className="only-read">The five steps</h2>
          <Steps />
        </div>
      </section>

      <section className="band band-tint">
        <div className="wrap order">
          <div>
            <h2>What it tries to protect, most important first</h2>
            <p className="lead">Every possible fix is compared in this order. The smallest change wins.</p>
          </div>
          <ol>
            {order.map(([title, text]) => (
              <li key={title}><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap questions">
          <h2>Questions coordinators ask</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band closing">
        <div className="wrap">
          <h2>See it on today&apos;s timetable</h2>
          <Link className="button button-marigold" href="/timetable">
            Open today&apos;s timetable <Icon name="arrow" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
