# Codex study context

Read this file at the start of a study session, then check `PROGRESS.md`, `STUDY_LOG.md`, and the current files in the relevant `partN/` folder. This is a snapshot for resuming work; the study log contains the session history.

## Learner and goal

- The learner is reviewing Full Stack Open Parts 1–3 from the beginning and considers themself a fast learner, but currently remembers little of the material.
- Keep the repository focused on study notes, exercises, review code, and portable progress.
- Teach interactively: ask one manageable recall or coding question at a time, respond to the learner's attempt, give targeted hints/explanations, then choose the next step based on what they demonstrate.
- Be encouraging and matter-of-fact about forgotten material. Rebuild from fundamentals without implying they should already remember it.

## Progress snapshot — 2026-12-31

## Part 3a started

All 14 Part 1 exercises are complete and browser-checked. In `part1/app/src`, Course Information (`Course.jsx`) uses props and array methods, Unicafe uses derived statistics and a guard clause, and Anecdotes uses immutable vote updates and a derived leader. `main.jsx` currently imports Countries.jsx as `App`. Earlier form and validation practice is in `part1/bareTest/src/App.jsx`.

## How to continue

Exercises 2.1–2.20 are complete. The Phonebook in `part1/app/src/Phonebook.jsx` uses the Axios service in `services/persons.js` for all four CRUD operations. See `part1/app/README.md` for startup commands.

The learner verified temperature, wind and icons for multiple countries. Part 3a began with a comparison of the learner’s C socket server and the [Node HTTP example](part3/README.md#resume-here). In `part3/server.js`, they routed GET paths, returned 404 for unknown routes, and read a raw POST body with `request.on('data')` and `request.on('end')`.

The learner explained chunked request streams, installed Express in `part3`, added `/hello/:name`, enabled `express.json()`, and built the complete in-memory `/api/persons` CRUD API. POST validates fields and duplicate names with `400` and `409` responses. GET, PUT, and DELETE handle missing IDs with `404`, update records immutably, and return successful responses. The learner tested the routes with an API client.

The learner then added custom request-logging middleware and explained that `next()` passes control to the next matching middleware or route. A request to `/api/persons` logged `GET /api/persons` and returned `200` JSON successfully.

Next, install and configure the `morgan` package for standard request logging.

## Recordkeeping

- Append a concise dated note to `STUDY_LOG.md` only for meaningful milestones, changes of direction, or useful stopping points. Skip routine exchanges. Update `PROGRESS.md` when the demonstrated level of understanding changes.
- Keep this snapshot current when a major topic is completed or the immediate next step changes.
- Keep runnable exercises/code in the matching part folder, and preserve the learner's attempts where practical.
- Do not claim the full ChatGPT transcript is stored here: the journal is a concise study record.
