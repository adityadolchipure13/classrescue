import { readByAi } from "../../lib/readByAi.js";
import { readByRules } from "../../lib/readByRules.js";
import { nextStep } from "../../lib/nextStep.js";

const MAX_LENGTH = 300;
const isText = (value) => typeof value === "string" && value.trim() && value.length <= MAX_LENGTH;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const { message, answers = [] } = req.body ?? {};
  if (!isText(message) || !Array.isArray(answers) || answers.length > 5 || !answers.every(isText)) {
    return res.status(400).json({ error: "Send a message of up to 300 letters." });
  }

  try {
    return res.json({ ...nextStep(await readByAi(message, answers)), readBy: "ai" });
  } catch (error) {
    console.error("AI reading failed, using the backup rules:", error.message);
    return res.json({ ...nextStep(readByRules(message, answers)), readBy: "rules" });
  }
}
