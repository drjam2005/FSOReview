# Codex study context

Read this file at the start of a study session, then check `PROGRESS.md`, `STUDY_LOG.md`, and the current files in the relevant `partN/` folder. This is a snapshot for resuming work; the study log contains the session history.

## Learner and goal

- The learner is reviewing Full Stack Open Parts 1–3 from the beginning and considers themself a fast learner, but currently remembers little of the material.
- Keep the repository focused on study notes, exercises, review code, and portable progress.
- Teach interactively: ask one manageable recall or coding question at a time, respond to the learner's attempt, give targeted hints/explanations, then choose the next step based on what they demonstrate.
- Be encouraging and matter-of-fact about forgotten material. Rebuild from fundamentals without implying they should already remember it.

## Progress snapshot — 2026-12-22

## Part 2 in progress

All 14 Part 1 exercises are complete and browser-checked. In `part1/app/src`, Course Information (`Course.jsx`) uses props and array methods, Unicafe uses derived statistics and a guard clause, and Anecdotes uses immutable vote updates and a derived leader. `main.jsx` currently renders App.jsx. Earlier form and validation practice is in `part1/bareTest/src/App.jsx`.

## How to continue

Exercises 2.1–2.10 are complete. App.jsx renders Phonebook.jsx in `part1/app/src`. Filter, PrintPersons and PersonForm are extracted and browser-tested. Part 2c has started. The learner has written an HTTP server in C, explained why a refresh resets contacts and predicted the order for an already fulfilled promise and a timer.

The learner verified that GET /persons returns an array. In `part1/app/src/Phonebook.jsx`, getPersons awaits axios.get and logs response.data. It is uncalled and contacts still use local state. Restart JSON Server from `part1/app` with `npx json-server db.json --port 3001` if needed.

Resume with “If you called getPersons() directly in the Phonebook component body, what would happen each time you typed in the search field?” Wait for the answer before introducing useEffect and loading contacts into state.

## Recordkeeping

- Append a concise dated note to `STUDY_LOG.md` only for meaningful milestones, changes of direction, or useful stopping points. Skip routine exchanges. Update `PROGRESS.md` when the demonstrated level of understanding changes.
- Keep this snapshot current when a major topic is completed or the immediate next step changes.
- Keep runnable exercises/code in the matching part folder, and preserve the learner's attempts where practical.
- Do not claim the full ChatGPT transcript is stored here: the journal is a concise study record.
