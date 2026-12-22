import { useState } from "react";
import { periods } from "../lib/sampleDay.js";
import { useToday } from "../lib/useRescueDay.js";
import { freeIn } from "../lib/whoIsFree.js";
import Icon from "../components/Icon.js";
import Layout from "../components/Layout.js";
import PageTitle from "../components/PageTitle.js";
import WhoIsFree from "../components/WhoIsFree.js";

export default function TeachersPage() {
  const { day } = useToday();
  const [period, setPeriod] = useState(periods[0]);
  const free = freeIn(period.id, day);
  const groups = [
    { title: "Teachers", icon: "people", names: free.teachers, colour: "blue" },
    { title: "Classrooms", icon: "door", names: free.rooms, colour: "orange" },
    { title: "Labs", icon: "lab", names: free.labs, colour: "teal" },
  ];

  return (
    <Layout title="Teachers and rooms" description="See which teachers, classrooms and labs are free in each period today.">
      <PageTitle colour="teal" icon="people" title="Teachers and rooms">
        Choose a period to see who and what is free. Problems you report are already counted.
      </PageTitle>

      <div className="wrap free-page">
        <div className="period-picker" role="group" aria-label="Period">
          {periods.map((p) => (
            <button key={p.id} aria-pressed={p.id === period.id} onClick={() => setPeriod(p)}>{p.label}</button>
          ))}
        </div>

        <div className="free-groups" aria-live="polite">
          {groups.map(({ title, icon, names, colour }) => (
            <section key={title} className="free-group">
              <h2><span className={`disc ${colour}`}><Icon name={icon} /></span>{title}</h2>
              {names.length ? (
                <ul>{names.map((name) => <li key={period.id + name} className={colour}>{name}</li>)}</ul>
              ) : (
                <p>None free at {period.label}</p>
              )}
            </section>
          ))}
        </div>

        <section className="sheet" aria-label="The whole day">
          <WhoIsFree day={day} title="The whole day" />
        </section>
      </div>
    </Layout>
  );
}
