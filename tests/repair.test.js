import test from "node:test";
import assert from "node:assert/strict";
import { lectures, teachers, rooms, classes } from "../src/lib/sampleDay.js";
import { planRepair } from "../src/lib/repair.js";
import { findProblems } from "../src/lib/clashCheck.js";
import { whyItWorks, whyNotPossible } from "../src/lib/explain.js";

const newDay = () => ({ lectures, blocks: [] });
const away = (resource, from = null, to = null) => ({ resource, change: "unavailable", from, to });
const back = (resource, from = null) => ({ resource, change: "available", from, to: null });
const apply = (day, ...changes) => planRepair(day, changes);
const find = (plan, id) => plan.lectures.find((l) => l.id === id);

test("Patil away after 11: only SY-B DSA changes and Deshmukh takes it", () => {
  const plan = apply(newDay(), away("Patil", 11));
  assert.deepEqual(plan.steps.map((s) => s.before.id), ["b-dsa"]);
  assert.equal(find(plan, "b-dsa").teacher, "Deshmukh");
  assert.equal(find(plan, "b-dsa").room, "302");
  assert.equal(find(plan, "a-dsa").teacher, "Patil");
  assert.deepEqual(plan.steps[0].others.map((o) => o.teacher).includes("Joshi"), true);
  assert.deepEqual(plan.problems, []);
});

test("Lab 2 down: the lab session moves to Lab 1 at 12-1, never to a classroom", () => {
  const plan = apply(newDay(), away("Lab 2"));
  const lab = find(plan, "a-dbms");
  assert.deepEqual([lab.period, lab.room, lab.teacher], ["12-1", "Lab 1", "Kulkarni"]);
  assert.match(whyItWorks(plan.steps[0], plan).join(" "), /No lab is free at 11–12/);
});

test("second disruption keeps the first fix", () => {
  const first = apply(newDay(), away("Patil", 11));
  const second = apply(first, away("Lab 2"));
  assert.equal(find(second, "b-dsa").teacher, "Deshmukh");
  assert.equal(find(second, "a-dbms").room, "Lab 1");
  assert.deepEqual(second.keptFixes.map((l) => l.id), ["b-dsa"]);
});

test("a broken earlier fix is reported and repaired", () => {
  const first = apply(newDay(), away("Patil", 11));
  const second = apply(first, away("Deshmukh"));
  assert.equal(second.steps[0].brokeEarlierFix, true);
  assert.equal(find(second, "b-dsa").teacher, "Joshi");
});

test("when nobody is left the class is named, not given an invented teacher", () => {
  let day = apply(newDay(), away("Patil", 11));
  day = apply(day, away("Deshmukh"));
  day = apply(day, away("Joshi", 11));
  assert.equal(find(day, "b-dsa").unfixed, true);
  assert.equal(find(day, "b-maths").teacher, "Kulkarni");
  const step = day.steps.find((s) => s.after.id === "b-dsa");
  assert.match(whyNotPossible(step, day)[0], /no teacher is free/);
});

test("both labs down: the lab session cannot be fixed", () => {
  const plan = apply(newDay(), away("Lab 1"), away("Lab 2"));
  assert.equal(find(plan, "a-dbms").unfixed, true);
});

test("a class that could not be fixed is saved once someone is back", () => {
  const stuck = apply(newDay(), away("Lab 1"), away("Lab 2"));
  const saved = apply(stuck, back("Lab 1"));
  assert.equal(find(saved, "a-dbms").room, "Lab 1");
});

test("an earlier fix stays when another free teacher can save the new class", () => {
  const first = planRepair(newDay(), [away("Joshi", 12)], {
    "b-maths": { period: "12-1", teacher: "Kulkarni", room: "302" },
  });
  const second = apply(first, away("Lab 2"));
  assert.equal(find(second, "b-maths").teacher, "Kulkarni");
  assert.equal(find(second, "a-dbms").teacher, "Deshmukh");
});

test("an earlier fix gives way only when that saves another class", () => {
  const first = planRepair(newDay(), [away("302", 12)], {
    "b-maths": { period: "12-1", teacher: "Joshi", room: "Lab 1" },
  });
  const second = apply(first, away("Lab 2"));
  assert.equal(find(second, "a-dbms").room, "Lab 1");
  assert.equal(find(second, "b-maths").room, "303");
});

test("the clash check catches a bad timetable by itself", () => {
  const bad = lectures.map((l) => (l.id === "b-dsa" ? { ...l, teacher: "Kulkarni", room: "Lab 2" } : l));
  const problems = findProblems(bad, []).join("; ");
  assert.match(problems, /Kulkarni has two classes at 11–12/);
  assert.match(problems, /Lab 2 has two classes at 11–12/);
});

test("no clash in any sequence of three disruptions", () => {
  const names = [...teachers, ...rooms.map((r) => r.id), ...classes];
  const reports = names.flatMap((n) => [away(n), away(n, 11), away(n, 12), away(n, null, 11), away(n, 11, 12)]);
  let checked = 0;
  for (const a of reports) {
    const first = apply(newDay(), a);
    assert.deepEqual(first.problems, []);
    for (const b of reports) {
      const second = apply(first, b);
      assert.deepEqual(second.problems, [], JSON.stringify([a, b]));
      const third = apply(second, reports[(checked * 7) % reports.length]);
      assert.deepEqual(third.problems, []);
      checked += 1;
    }
  }
  assert.equal(checked, reports.length ** 2);
});
