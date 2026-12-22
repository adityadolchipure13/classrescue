# ClassRescue

Type what went wrong today. ClassRescue finds the affected classes, repairs the timetable without a clash, and writes the notice.

Built for AIgnite 2026, ACES, JSPM's RSCOE, Pune. Live at https://classrescue-sand.vercel.app

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. For AI reading, copy `.env.example` to `.env.local` and add a free Gemini key. Without a key, a simple rule-based reader is used and the screen says so.

`npm test` runs the checks, including thousands of three-problem sequences that must never create a clash.

## How it works

```
message -> AI reads it -> is it clear? -> repair engine -> clash check -> coordinator accepts -> timetable + notices
                              | no
                              v
                         ask a question
```

AI only turns the message into data (who, from when). It never picks a teacher or room. Our own code does that and checks the result.

## Pages

| Page | For |
| --- | --- |
| `/` | Welcome: what it does, with a real repair playing |
| `/timetable` | The coordinator: report a problem, see the fix, accept it |
| `/teachers` | Who and what is free in each period |
| `/notices` | Students: the corrected timetable and notices, ready to print or send |
| `/how-it-works` | The steps, the order of importance and common questions |

## Folders

| Folder | What is inside |
| --- | --- |
| `src/pages` | The five pages and the `/api/understand` route (keeps the AI key on the server) |
| `src/components` | Layout, timetable, message box, repair plan, notices |
| `src/lib` | All the logic, with no screen code |
| `src/styles` | Colours and basics, layout, then one file for each part |
| `tests` | Tests for the repair engine and for message reading |

Files to read first in `src/lib`: `repair.js` (finds the fix), `clashCheck.js` (checks it again), `readByAi.js` (understands the message), `explain.js` (gives the reasons).

See [DECISIONS.md](DECISIONS.md) for why it is built this way.
