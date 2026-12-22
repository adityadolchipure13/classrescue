import { teachers, rooms, classes } from "./sampleDay.js";

// Backup reader. It is used only when the AI cannot be reached, so the app
// still works with no internet. It returns the same shape as readByAi.js.

const PROBLEM =
  /leave|absent|unavailable|\bnot\b|n't|\bcant\b|\bwont\b|cannot|down|broken|issue|problem|fail|sick|ill\b|fever|unwell|emergency|need|exam|booked|occupied|reserved|closed|leak|power|repair|maintenance|crash|stopped|late|leaving|leaves|\bleft\b|going|meeting|seminar|event|visit|busy|only|nahi|nahin|nahit|chutti|suttee|sutti|kharab|\bband\b|back|again|cancel/;
const BACK = /\bback\b|working again|working now|available again|(leave|chutti) (is )?cancel|repaired|is fixed/;
const OTHER_DAY = /tomorrow|yesterday|next week|\b(mon|tues|wednes|thurs|fri|satur)day\b|\budya\b/;
const WHOLE_DAY = /today|whole day|full day|all day|entire day|\baaj\b|din ?bhar|divasbhar|poora din|pura din/;
const NUMBER_WORDS = { ten: "10", eleven: "11", twelve: "12", noon: "12", one: "1" };
const HOUR = "(\\d{1,2})(?::(\\d{2}))?\\s*(?:am|pm|baje|vajta|o'?clock)?";

const toHour = (hour, minutes) => {
  const h = Number(hour);
  return (h < 8 ? h + 12 : h) + Number(minutes ?? 0) / 60;
};

const capitalise = (word) => word[0].toUpperCase() + word.slice(1);

const clean = (text) =>
  text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/\b(after|from|post|since|till|until|before|at|by|to|past) (ten|eleven|twelve|noon|one)\b/g,
      (_, word, number) => `${word} ${NUMBER_WORDS[number]}`);

/** Number of single-letter edits between two words. */
function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

function findNames(text) {
  const names = [];
  const unknown = [];

  if (/\b(both|all) (the )?labs\b/.test(text)) {
    names.push(...rooms.filter((r) => r.isLab).map((r) => r.id));
  }
  for (const [, number] of text.matchAll(/\blab(?:\s*no\.?)?\s*-?\s*(\d+)\b/g)) {
    const id = `Lab ${number}`;
    (rooms.some((r) => r.id === id) ? names : unknown).push(id);
  }
  for (const [, id] of text.matchAll(/\b(\d{3})\b/g)) {
    if (rooms.some((r) => r.id === id)) names.push(id);
    else unknown.push(`Room ${id}`);
  }
  const words = text.match(/[a-z]+/g) ?? [];
  for (const teacher of teachers) {
    const name = teacher.toLowerCase();
    if (words.includes(name)) names.push(teacher);
    else {
      const typo = words.find((w) => w.length > 3 && editDistance(w, name) <= 2);
      if (typo) unknown.push(typo);
    }
  }
  for (const [, before, after] of text.matchAll(/\b([a-z]+) (?:sir|madam|ma'?am|mam|miss)\b|\bprof\.? ([a-z]+)/g)) {
    const word = before ?? after;
    const isKnown = teachers.some((t) => t.toLowerCase() === word) || unknown.includes(word);
    if (!isKnown && !/^(the|a|one|our|some|sir|which|and)$/.test(word)) unknown.push(word);
  }
  if (!names.length && !unknown.length) {
    for (const name of classes) {
      if (new RegExp(name.replace("-", "[ -]?"), "i").test(text)) names.push(name);
    }
  }
  const vagueLab = !names.length && !unknown.length && /\blabs?\b|computers|\bpcs?\b/.test(text);
  return { names: [...new Set(names)], unknown: [...new Set(unknown)], vagueLab };
}

function findTime(text) {
  // Room numbers must not be read as hours.
  const t = text.replace(/\blab(?:\s*no\.?)?\s*-?\s*\d+\b|\b\d{3}\b/g, " ");
  const match = (pattern) => t.match(new RegExp(pattern.replace(/H/g, HOUR)));
  let m;

  if ((m = match("H\\s*(?:-|to|till|until|and)\\s*H"))) {
    return { from: toHour(m[1], m[2]), to: toHour(m[3], m[4]) };
  }
  if ((m = match("(?:late|coming|come|reach|arriv\\w*|join\\w*)\\s.*?H")) && !/n't|\bnot\b|\bwont\b/.test(t)) {
    return { from: null, to: toHour(m[1], m[2]) };
  }
  if ((m = match("(?:till|until|before|upto|up to)\\s*H")) || (m = match("H\\s*(?:tak|paryant)"))) {
    const hour = toHour(m[1], m[2]);
    const presentTill = /(only|available|here|present|free)\b.*(till|until|upto|up to|tak)/.test(t) && !/n't|\bnot\b|unavailable/.test(t);
    return presentTill ? { from: hour, to: null } : { from: null, to: hour };
  }
  if (
    (m = match("(?:after|post|from|since|past|leaving (?:at|by)|leaves (?:at|by)|left at|going (?:home )?at)\\s*H")) ||
    (m = match("H\\s*(?:onwards?|ke baad|nantar|pasun|\\bse\\b)"))
  ) {
    return { from: toHour(m[1], m[2]), to: null };
  }
  if ((m = match("\\bat\\s*H"))) {
    const hour = toHour(m[1], m[2]);
    return { from: hour, to: hour + 1 };
  }
  return WHOLE_DAY.test(t) ? { from: null, to: null } : null;
}

/** Read the message. Later answers from the coordinator win over the first message. */
export function readByRules(message, answers = []) {
  const first = clean(message);
  const later = clean(answers.join(". "));
  const answered = findNames(later);
  const found = answered.names.length ? { ...answered, unknown: [] } : findNames(first);
  const time = findTime(later) ?? findTime(first);
  const change = BACK.test(first) && !/not back|n't be back/.test(first) ? "available" : "unavailable";

  return {
    isProblem: PROBLEM.test(first) || answers.length > 0,
    isOtherDay: OTHER_DAY.test(first),
    unknown: found.unknown.map(capitalise),
    vagueLab: found.vagueLab,
    items: found.names.map((resource) => ({
      resource,
      change,
      hasTime: time !== null || change === "available",
      from: time?.from ?? null,
      to: time?.to ?? null,
    })),
  };
}
