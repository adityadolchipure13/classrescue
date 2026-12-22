import { useRef } from "react";
import Head from "next/head";
import { useRescueDay } from "../lib/useRescueDay.js";
import SheetHeader from "../components/SheetHeader.js";
import Timetable from "../components/Timetable.js";
import WhoIsFree from "../components/WhoIsFree.js";
import MessageBox from "../components/MessageBox.js";
import QuestionBox from "../components/QuestionBox.js";
import RepairPlan from "../components/RepairPlan.js";
import Notices from "../components/Notices.js";
import DayLog from "../components/DayLog.js";

export default function Home() {
  const { day, stage, send, chooseOption, accept, undo, startAgain, cancel } = useRescueDay();
  const sheet = useRef(null);
  const affected = stage.name === "plan" ? stage.plan.steps.map((s) => s.before.id) : [];

  function acceptAndShow() {
    accept();
    // On a phone the timetable is above the plan, so bring the result into view.
    sheet.current.scrollIntoView({ block: "nearest" });
  }

  return (
    <>
      <Head>
        <title>ClassRescue: fix today's timetable</title>
        <meta name="description" content="Type what has gone wrong. ClassRescue repairs today's college timetable without creating a clash." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <SheetHeader />
      <main className="layout">
        <section className="sheet" ref={sheet} aria-label="Today's timetable">
          <Timetable lectures={day.lectures} affected={affected} />
        </section>

        <section className="desk" aria-label="Report a problem">
          {stage.name === "ask" ? (
            <QuestionBox stage={stage} onAnswer={send} onCancel={cancel} />
          ) : (
            <MessageBox stage={stage} onSend={send} />
          )}
          <div aria-live="polite">
            {stage.name === "plan" && (
              <RepairPlan stage={stage} onChoose={chooseOption} onAccept={acceptAndShow} onCancel={cancel} />
            )}
          </div>
          {stage.name !== "plan" && <Notices day={day} />}
          <DayLog day={day} onUndo={undo} onStartAgain={startAgain} />
        </section>

        <section className="sheet" aria-label="Who and what is free">
          <WhoIsFree day={day} />
        </section>
      </main>
    </>
  );
}
