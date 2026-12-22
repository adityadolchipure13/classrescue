import { applyPlan, newDay } from "./dayStore.js";
import { planRepair } from "./repair.js";

/** The example on the welcome page. It is worked out by the real repair engine, not drawn by hand. */
export const demoMessage = "Patil sir is on leave after 11";

const start = newDay();
const plan = planRepair(start, [{ resource: "Patil", change: "unavailable", from: 11, to: null }]);
export const demoDay = applyPlan(start, plan, demoMessage);
