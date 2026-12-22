import Link from "next/link";
import { useToday } from "../lib/useRescueDay.js";
import Icon from "../components/Icon.js";
import Layout from "../components/Layout.js";
import Notices from "../components/Notices.js";
import PageTitle from "../components/PageTitle.js";
import Timetable from "../components/Timetable.js";
import Today from "../components/Today.js";

export default function NoticesPage() {
  const { day } = useToday();

  return (
    <Layout title="Notice board" description="Today's corrected timetable and notices for SY-A and SY-B students, ready to print or send.">
      <PageTitle colour="marigold" icon="notice" title="Notice board">
        Today&apos;s timetable and changes for students. <Today />
      </PageTitle>

      <div className="wrap board">
        <section className="sheet" aria-label="Timetable">
          <Timetable lectures={day.lectures} affected={[]} />
          <button className="button button-light print-button" onClick={() => window.print()}>
            <Icon name="print" /> Print for the notice board
          </button>
        </section>
        {day.history.length ? (
          <Notices day={day} />
        ) : (
          <div className="no-notices">
            <h2>No changes today</h2>
            <p>Classes are as printed. When a fix is accepted, its notices appear here.</p>
            <Link className="button" href="/timetable">Report a problem</Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
