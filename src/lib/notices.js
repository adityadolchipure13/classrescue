import { classes, lectures as original } from "./sampleDay.js";
import { findPeriod, nameOf } from "./availability.js";
import { isChanged } from "./repair.js";

export const languages = { en: "English", mr: "मराठी", hi: "हिंदी" };

// Labels, not sentences, so a teacher's gender never has to be guessed.
const words = {
  en: {
    change: "Timetable change today",
    corrected: "Corrected timetable for today",
    takeClass: "Please take this class today",
    prof: "Prof.",
    time: "Time",
    teacher: "Teacher",
    room: "Room",
    was: (old) => `(earlier ${old})`,
    notHeld: "will not be held today",
  },
  mr: {
    change: "आजच्या वेळापत्रकात बदल",
    corrected: "आजचे सुधारित वेळापत्रक",
    takeClass: "कृपया आज हा तास घ्यावा",
    prof: "प्रा.",
    time: "वेळ",
    teacher: "शिक्षक",
    room: "खोली",
    was: (old) => `(आधी ${old})`,
    notHeld: "आज होणार नाही",
  },
  hi: {
    change: "आज के टाइमटेबल में बदलाव",
    corrected: "आज का संशोधित टाइमटेबल",
    takeClass: "कृपया आज यह क्लास लें",
    prof: "प्रो.",
    time: "समय",
    teacher: "शिक्षक",
    room: "कमरा",
    was: (old) => `(पहले ${old})`,
    notHeld: "आज नहीं होगा",
  },
};

const originalOf = (lecture) => original.find((l) => l.id === lecture.id);
const time = (lecture) => findPeriod(lecture.period).label;

function detailLines(lecture, w) {
  const old = originalOf(lecture);
  const line = (label, now, before) =>
    `${label}: ${now}${now === before ? "" : ` ${w.was(before)}`}`;
  return [
    line(w.time, time(lecture), time(old)),
    line(w.teacher, `${w.prof} ${lecture.teacher}`, `${w.prof} ${old.teacher}`),
    line(w.room, nameOf(lecture.room), nameOf(old.room)),
  ];
}

function classNotice(className, lectures, w) {
  const title = lectures.some((l) => l.revision > 1) ? w.corrected : w.change;
  const parts = lectures.map((l) =>
    l.unfixed
      ? `${l.subject}, ${time(originalOf(l))}: ${w.notHeld}`
      : [l.subject, ...detailLines(l, w)].join("\n")
  );
  return `*${className}: ${title}*\n${parts.join("\n\n")}`;
}

function teacherNotice(lecture, w) {
  return [
    `*${w.prof} ${lecture.teacher}: ${w.takeClass}*`,
    `${lecture.className}, ${lecture.subject}`,
    `${w.time}: ${time(lecture)}`,
    `${w.room}: ${nameOf(lecture.room)}`,
  ].join("\n");
}

/** Notices for the current timetable, built only from checked data. */
export function writeNotices(day, language) {
  const w = words[language];
  const changed = day.lectures.filter(isChanged);

  const forClasses = classes
    .map((name) => [name, changed.filter((l) => l.className === name)])
    .filter(([, lectures]) => lectures.length)
    .map(([name, lectures]) => ({ to: `${name} group`, text: classNotice(name, lectures, w) }));

  const forTeachers = changed
    .filter((l) => {
      const old = originalOf(l);
      return !l.unfixed && (l.teacher !== old.teacher || l.period !== old.period);
    })
    .map((l) => ({ to: `Prof. ${l.teacher}`, text: teacherNotice(l, w) }));

  return [...forClasses, ...forTeachers];
}
