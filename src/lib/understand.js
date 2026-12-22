import { readByRules } from "./readByRules.js";
import { nextStep } from "./nextStep.js";

/** Send the message to our server. With no network, read it here with the backup rules. */
export async function understand(message, answers) {
  try {
    const response = await fetch("/api/understand", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, answers }),
    });
    if (!response.ok) throw new Error(`Server replied ${response.status}`);
    return await response.json();
  } catch {
    return { ...nextStep(readByRules(message, answers)), readBy: "rules" };
  }
}
