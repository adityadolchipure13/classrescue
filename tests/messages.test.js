import test from "node:test";
import assert from "node:assert/strict";
import { readByRules } from "../src/lib/readByRules.js";
import { nextStep } from "../src/lib/nextStep.js";

const read = (message, ...answers) => nextStep(readByRules(message, answers));
const report = (resource, from = null, to = null, change = "unavailable") => ({ resource, change, from, to });

const clear = [
  ["Patil sir is on leave after 11", [report("Patil", 11)]],
  ["Patil sir won't be there post 11", [report("Patil", 11)]],
  ["patil sir wont come from 11 am", [report("Patil", 11)]],
  ["Patil sir 11 baje ke baad nahi aayenge", [report("Patil", 11)]],
  ["Patil sir is leaving at 11, family emergency", [report("Patil", 11)]],
  ["Patil sir will be late, coming at 11", [report("Patil", null, 11)]],
  ["Patil sir is only available till 11", [report("Patil", 11)]],
  ["Joshi madam is not available till 12", [report("Joshi", null, 12)]],
  ["Lab 2 PCs are down today", [report("Lab 2")]],
  ["lab2 computers not working after eleven", [report("Lab 2", 11)]],
  ["Room 302 is needed for an exam from 11 to 1", [report("302", 11, 13)]],
  ["302 booked for seminar 12-1", [report("302", 12, 13)]],
  ["Patil and Joshi are both on leave today", [report("Patil"), report("Joshi")]],
  ["Kulkarni madam absent at 11", [report("Kulkarni", 11, 12)]],
  ["Patil sir can't take the SY-B lecture after 11", [report("Patil", 11)]],
  ["Both labs are closed today", [report("Lab 1"), report("Lab 2")]],
  ["SY-A is going for an industrial visit after 11", [report("SY-A", 11)]],
  ["Lab 2 is working again", [report("Lab 2", null, null, "available")]],
];

for (const [message, changes] of clear) {
  test(`reads: ${message}`, () => {
    assert.deepEqual(read(message), { status: "ready", changes });
  });
}

const unclear = [
  ["Patil sir is on leave", /From what time is Patil/],
  ["Someone is absent today", /Who or what/],
  ["The lab is not working today", /Which lab/],
  ["Sharma sir is on leave after 11", /“Sharma” is not in today's timetable/],
  ["Patel sir is on leave after 11", /“Patel” is not in/],
  ["Room 305 is closed today", /“Room 305” is not in/],
  ["Patil sir is on leave tomorrow", /today's timetable only/],
  ["hello", /Who or what/],
  ["Patil sir teaches DSA after 11", /Who or what/],
];

for (const [message, question] of unclear) {
  test(`asks about: ${message}`, () => {
    const step = read(message);
    assert.equal(step.status, "ask");
    assert.match(step.question, question);
  });
}

test("answers complete an unclear message", () => {
  assert.deepEqual(read("Patil sir is on leave", "After 11").changes, [report("Patil", 11)]);
  assert.deepEqual(read("Patil sir is on leave", "Whole day").changes, [report("Patil")]);
  assert.deepEqual(read("Patel sir is on leave after 11", "Patil").changes, [report("Patil", 11)]);
  assert.deepEqual(read("The lab is not working today", "Lab 2").changes, [report("Lab 2")]);
  assert.match(read("Someone is absent", "Patil").question, /From what time/);
  assert.deepEqual(read("Someone is absent", "Patil", "After 11").changes, [report("Patil", 11)]);
});
