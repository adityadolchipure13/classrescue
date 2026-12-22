# Decisions

**Problem.** When a teacher or room is suddenly unavailable, the coordinator repairs the day by hand, in a hurry. Teachers get double-booked, students wait in empty rooms, and people hear too late.

## 1. Who decides the fix: AI or code?

| Option | Trade-off |
| --- | --- |
| AI does everything | Quick to build, but it can invent a teacher or miss a clash |
| Only code, fixed form | Safe, but nobody types in a fixed format |
| **AI reads, code decides (chosen)** | A little more work. Free typing, and every fix is proven |

## 2. How the fix is found

`repair.js` tries every allowed combination of period, teacher and room for the affected classes and keeps the cheapest one. The costs set the order of importance:

1. Save every class that can be saved.
2. Do not disturb a fix that was already announced.
3. Keep the same time.
4. Keep the same teacher and room.
5. If two teachers are free, prefer the one with fewer classes today.

Classes that are not affected are never touched.

## 3. Moving a class to another period

When Lab 2 fails at 11–12, no other lab is free then. Room 303 is free but is not a lab. Lab 1, Kulkarni and SY-A are all free at 12–1, so the session moves there. A class only moves later, never earlier, because students may not have arrived.

## 4. How we read the rules

- A teacher or room is free only in the listed hours, even if their own class is moved away.
- A lab session always needs a lab. A lecture may use a lab only when no classroom can be used.
- No time in the message ("Patil sir is on leave") means we ask. "Today" means the whole day.
- A name that is close but different ("Patel") is asked about, not corrected silently.

## 5. Clash check

`clashCheck.js` runs on the finished timetable, separately from the search. If it finds anything, the Update button is off and the timetable cannot be saved.

## 6. When the AI is slow or down

`gemini.js` starts with a quick Gemini model. If there is no answer in 2 seconds, it also asks the next one and takes the first good answer. After 9 seconds a simple rule-based reader takes over, and the screen says "Read without AI" so the coordinator checks it. The repair and the clash check never need AI, so they work the same either way.

## 7. How it looks

- **The college's own colours.** RSCOE maroon and navy, with marigold for the main action. Each subject has one colour everywhere.
- **Corrections look like a teacher's pen.** Red strikes out, blue writes in, yellow marks the cell, so a change is easy to spot without reading a guide.
- **The example on the welcome page is real.** The repair engine works it out.
- **Animations use CSS only.** No animation library, so the pages stay fast. They switch off for people who ask their device for less motion.

## 8. How it stays fast

- **Pages that only show information have no page script.** Home and How it works are plain HTML.
- **On the other pages React waits until it is needed.** The page is already complete, so `startWhenNeeded.js` starts React at the first touch, click or key. It starts at once when there is a saved change to show or a message in the link. A button pressed too early is remembered and pressed again. The trade-off: the first touch does a little more work.
- **Parts below the first screen are laid out only when scrolled near.**

## Left out on purpose

Login, a database, timetable editing and automatic sending. The day is saved in the browser. The coordinator always accepts a fix and sends the notice.
