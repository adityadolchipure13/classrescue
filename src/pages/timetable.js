import { useRef } from "react";
import { useRouter } from "next/router";
import { useToday } from "../lib/useRescueDay.js";
import DayLog from "../components/DayLog.js";
import DayStatus from "../components/DayStatus.js";
import Layout from "../components/Layout.js";
import MessageBox from "../components/MessageBox.js";
import Notices from "../components/Notices.js";
import QuestionBox from "../components/QuestionBox.js";
import RepairPlan from "../components/RepairPlan.js";
import Timetable from "../components/Timetable.js";
import Today from "../components/Today.js";
import WhoIsFree from "../components/WhoIsFree.js";

export default function TimetablePage() {
  const { day, stage, send, chooseOption, accept, undo, startAgain, cancel } = useToday();
  const { query } = useRouter();
  const example = typeof query.try === "string" ? query.try : "";
  const sheet = useRef(null);
  const affected = stage.name === "plan" ? stage.plan.steps.map((s) => s.before.id) : [];

  function acceptAndShow() {
    accept();
    // On a phone the timetable is above the plan, so bring the result into view.
    sheet.current.scrollIntoView({ block: "nearest" });
  }

  return (
    <Layout
      title="Today's timetable"
      description="Report a teacher, room or lab that is not available and repair today's timetable without a clash."
    >
      <div className="wrap desk-head">
        <div>
          <h1>Today&apos;s timetable</h1>
          <Today />
        </div>
        <DayStatus day={day} />
      </div>

      <div className="wrap layout">
        <section className="sheet" ref={sheet} aria-label="Timetable">
          <Timetable lectures={day.lectures} affected={affected} />
        </section>

        <section className="desk" aria-label="Report a problem">
          {stage.name === "ask" ? (
            <QuestionBox stage={stage} onAnswer={send} onCancel={cancel} />
          ) : (
            <MessageBox key={example} stage={stage} onSend={send} startWith={example} />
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
      </div>
    </Layout>
  );
}
