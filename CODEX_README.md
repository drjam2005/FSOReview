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

The learner installed Morgan and compared its `tiny` and `dev` formats, verifying logs for both `200` and `404` responses. They built the React app, configured Express with `express.static()` to serve `part1/app/dist`, switched `main.jsx` to render `Phonebook.jsx`, and changed the Axios service to use the same-origin `/api/persons` endpoint. The browser rendered the Phonebook successfully through Express.

The learner verified creating a person through the served Phonebook UI. The new record appeared, the browser request returned `201`, and refreshing preserved the record while the server stayed running.

The learner also verified updating and deleting people through the UI. Morgan showed the corresponding PUT and DELETE requests, and the refreshed list reflected the changes.

The learner refactored the Phonebook CRUD routes into `part3/routers/persons.js`, mounted with `app.use('/api/persons', personsRouter)`. They moved collection, ID, POST, PUT, and DELETE behavior into the router and tested the routed PUT and DELETE endpoints with `curl`.

The learner started a fresh `part3-2` project and connected a Vite React frontend to an Express backend. Development initially required CORS because Vite ran on port 5173 and Express on 3002. They then built the frontend and configured Express static middleware to serve `frontend/dist`, allowing both the React page and `/persons` API to run on port 3002. The production build renders successfully.

In `part3-2/backend`, the learner refactored the Phonebook routes into `routers/persons.js` and moved request logic into `controllers/persons.js`. The controller handles all CRUD operations, validation, status codes, and the `/info` response. The router now maps paths to named controller functions, and the complete API was tested successfully.

The learner then extracted the in-memory data into `models/persons.js`, exporting functions for reading, finding, creating, and deleting records. Controllers now use the model as the single source of truth. The update operation currently composes the model's delete and create functions.

Next, replace the in-memory model with MongoDB persistence.


## Recordkeeping

- Append a concise dated note to `STUDY_LOG.md` only for meaningful milestones, changes of direction, or useful stopping points. Skip routine exchanges. Update `PROGRESS.md` when the demonstrated level of understanding changes.
- Keep this snapshot current when a major topic is completed or the immediate next step changes.
- Keep runnable exercises/code in the matching part folder, and preserve the learner's attempts where practical.
- Do not claim the full ChatGPT transcript is stored here: the journal is a concise study record.
