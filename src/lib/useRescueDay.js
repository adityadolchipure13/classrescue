import { createContext, startTransition, useContext, useEffect, useState } from "react";
import { newDay, applyPlan, undoLast, saveDay, loadDay } from "./dayStore.js";
import { planRepair } from "./repair.js";
import { understand } from "./understand.js";

const IDLE = { name: "idle" };

/** One day shared by every page, so a fix made on the timetable shows on the notice board too. */
export const RescueDay = createContext(null);
export const useToday = () => useContext(RescueDay);

/** Holds today's timetable and the step the coordinator is on: idle, reading, ask, plan or done. */
export function useRescueDay() {
  const [day, setDay] = useState(newDay);
  const [stage, setStage] = useState(IDLE);

  useEffect(() => {
    const show = () => setDay(loadDay() ?? newDay());
    if (loadDay()) startTransition(show);
    // Keeps a notice board open in another tab up to date.
    window.addEventListener("storage", show);
    return () => window.removeEventListener("storage", show);
  }, []);

  function commit(next) {
    setDay(next);
    saveDay(next);
  }

  async function send(message, answers = []) {
    setStage({ name: "reading", message });
    const result = await understand(message, answers);

    if (result.status === "ask") {
      setStage({ ...result, name: "ask", message, answers });
      return;
    }
    const plan = planRepair(day, result.changes);
    if (plan.steps.length) {
      setStage({ name: "plan", message, plan, choices: {}, readBy: result.readBy });
    } else {
      commit(applyPlan(day, plan, message));
      setStage({ name: "done", plan });
    }
  }

  function chooseOption(option) {
    const choices = { ...stage.choices, [option.id]: option };
    setStage({ ...stage, choices, plan: planRepair(day, stage.plan.changes, choices) });
  }

  function accept() {
    commit(applyPlan(day, stage.plan, stage.message));
    setStage({ name: "done", plan: stage.plan });
  }

  function undo() {
    commit(undoLast(day));
    setStage(IDLE);
  }

  function startAgain() {
    commit(newDay());
    setStage(IDLE);
  }

  return { day, stage, send, chooseOption, accept, undo, startAgain, cancel: () => setStage(IDLE) };
}
