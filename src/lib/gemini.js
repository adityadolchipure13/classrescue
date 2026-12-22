const API_URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const TIMEOUT_MS = 9000;
const HEAD_START_MS = 2000;
// All have a free tier. If one is slow or busy, the next one starts. The quickest one gets a second try.
const MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-helium"];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function askModel(model, { instructions, input, schema }, signal) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Api-Revision": "2026-05-20",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      model,
      system_instruction: instructions,
      input,
      generation_config: { thinking_level: "minimal" },
      response_format: { type: "text", mime_type: "application/json", schema },
    }),
    signal,
  });
  if (!response.ok) {
    throw new Error(`${model} replied ${response.status}: ${(await response.text()).slice(0, 200)}`);
  }

  const { steps } = await response.json();
  const text = steps
    .filter((step) => step.type === "model_output")
    .flatMap((step) => step.content)
    .map((part) => part.text ?? "")
    .join("");
  const answer = JSON.parse(text);
  console.info(`Read by ${model}`);
  return answer;
}

/** Ask the models one after another and return the first good answer as data. */
export async function askGemini(question) {
  if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not set");
  const answered = new AbortController();
  const signal = AbortSignal.any([answered.signal, AbortSignal.timeout(TIMEOUT_MS)]);

  const attempts = MODELS.map(async (model, i) => {
    await wait(i * HEAD_START_MS);
    signal.throwIfAborted();
    return askModel(model, question, signal);
  });
  try {
    return await Promise.any(attempts);
  } catch ({ errors }) {
    throw new Error(errors.map((e) => e.message).join(" | "));
  } finally {
    answered.abort();
  }
}
