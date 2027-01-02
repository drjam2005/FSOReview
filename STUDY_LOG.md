# Study log

This file keeps the useful study history inside the repository so it travels with a clone. Entries capture prompts, attempts, feedback, and next steps; they are a learning journal rather than a verbatim export of the ChatGPT conversation.

## 2026-12-19 — Part 1 kickoff

### Goal and workspace

- Decided to review Full Stack Open Parts 1–3 from the beginning and use this repository as a portable study workspace.
- Added a roadmap, progress tracker, per-part folders, notes folder, and `.gitignore`.
- Linked the official course sections in the repo README. The official Part 1 setup uses Vite.

### Components and props

- Prompt: explain what a React component is and write a greeting component.
- Recall: described a component as reusable UI that can be used in a document or inside another component; initially forgot the syntax.
- Practice: created `part1/components.jsx` with `Greeting` and `App`; then updated `Greeting` to accept `{ name }` and rendered it with `James` and `John` props.
- Feedback: component names are capitalized; components return JSX; props are input values passed by the parent. Reusing a component more than once is fine.
- Status: component/JSX and props/composition basics recalled and demonstrated.

### State and event handlers

- Prompt: distinguish props from state, then add a click counter.
- Recall: props are properties passed into a component; state is data that can change.
- First attempt: began an `increment` function but was unsure how to initialize or update state and how to connect a click handler.
- Guided example introduced `useState`, a setter callback, and `onClick={increment}`.
- Follow-up attempt correctly used `useState(0)`, a functional state update, and `onClick={increment}` inside `Counter`; rendered `<Counter />` from `App`.
- Current code issue identified: state is named `currentCount`, but JSX displays `{count}`. Change it to `{currentCount}` before running.
- Status: state and event handling are in progress; revisit by completing and interacting with the counter.

### Running React code locally

- Asked how to test the component. Explained that a standalone JSX file needs a React development setup.
- Planned Vite app path: `part1/app`; Vite's dev server runs through Node, and the browser renders the React app. Use the browser and terminal output to check behavior/errors.
- Asked for a Node/npm rundown. Covered Node as a JavaScript runtime, npm as package manager/script runner, `package.json`, `package-lock.json`, `node_modules`, Vite, browser execution, and the distinction between the React frontend and a future Node/Express backend.

### Next study step at that point in the conversation

The initial plan was to fix the `currentCount` JSX reference in `part1/components.jsx`, then use a Vite app under `part1/app`. The learner subsequently asked to make a setup primer and walk through it interactively, so the active next step is now Part 0 as recorded below.

### Recordkeeping preference

User asked for review progress and history to be updated after each prompt. Continue appending concise study exchanges and adjusting `PROGRESS.md` as understanding changes. Keep code attempts in their part folders.

User also asked for a Codex-readable progress summary. Added `CODEX_README.md` as the resume snapshot and `AGENTS.md` so future Codex sessions are directed to read the snapshot and maintain the study record.

User asked for a local Part 0 covering React project setup from the ground up and npm commands. Added `part0/README.md` with a Vite scaffold walkthrough, Node/npm overview, command explanations, an optional manual setup, build/preview, Git portability, and troubleshooting. Added Part 0 checklist items to `PROGRESS.md` and updated the Codex resume snapshot. The learner has not yet worked through the guide interactively.

User clarified they want Codex to walk them through Part 0 interactively, one small step at a time, rather than only receive a written guide. Begin by checking Node/npm versions and wait for the learner's output.

### Interactive setup step 1 — Node.js and npm versions

- Asked the learner to run `node --version` and `npm --version` in their terminal.
- Learner ran them from `~/Projects/FSOReview/part0` and reported Node `v26.13.0` and npm `12.2.2`.
- Marked the version-check item complete in `PROGRESS.md`.
- Next: run the Vite scaffold command from that current directory (`npm create vite@latest react-starter -- --template react`). The `part0/react-starter` directory was absent when inspected.

### Documentation refresh before push

- Learner said they are going to push and asked to update all Markdown files first.
- Inspected the workspace and found `part1/app/` already contains a Vite + React starter with dependencies installed. Its dev server has not been confirmed running. `part0/react-starter/` is still absent.
- Updated the Part 0 setup guide with the correct command for running from inside `part0/`, documented the distinction between the Part 0 setup project and Part 1 playground, and replaced the generated Vite README with study-focused guidance.
- Updated root, per-part, notes, Codex, progress, and repository instruction Markdown files to reflect the same current state.
- Paused before creating the Part 0 app so the learner can push. Resume with `npm create vite@latest react-starter -- --template react` from `part0/`, waiting for output.

## 2026-12-20 — Part 0 setup resumed

- Learner asked to continue. Confirmed the starter folder was absent and explained that Vite generates the initial React files. Awaiting the first prompt or output before proceeding.
- Learner asked about omitting the template flag. Explained interactive framework and variant selection versus preselecting React with JavaScript. Awaiting terminal output.
- Learner understood template selection and requested Part 1. Found the Part 0 TypeScript starter and corrected counter JSX. Asked about independent state in two counters. Awaiting prediction.
- Learner correctly explained that each Counter has its own state. Confirmed the resulting counts of 2 and 0. Next, conditionally display "Goal reached!" at 5 or above.
- Learner used && correctly but tried to reassign a constant after calling setCount and returned adjacent JSX. Explained deriving the condition during render. Await that edit before practicing fragments.
- Completed conditional rendering. The learner moved isReached into component scope, grouped siblings with a fragment, and correctly selected messages with a ternary. Next up is map() for lists.
- Completed list rendering. The learner corrected a quoted key to use each fruit's ID, so the two Apples have distinct keys. Next, include FruitList in App.
- Added FruitList to App and wrote a controlled NameInput with separate draft and submitted values. Paused before preventDefault to learn a minimal manual React setup in part1/bare-react.
- Manually set up part1/bare-react and started Vite on port 5173. Learner explained dependency types and the root container. Reviewed named and default imports. Learner confirmed the heading rendered in the browser. Next, build a controlled input directly in App.
- Learner confirmed the form works after adding preventDefault, updating the greeting on submit and making Reset a non-submit button. Asked how to reuse the minimal setup.
- Learner independently recreated the React setup in part1/bareTest and confirmed the heading rendered. Next up is debugging state updates.
- Traced mixed state updates and identified which references change after an immutable update. Started People Manager with correct age updates. Next, group each person's controls inside the keyed list item.

## 2026-12-20 — People Manager checkpoint

- The learner requested milestone-based logging. Skip routine exchanges.
- In `part1/bareTest/src/App.jsx`, the learner grouped each row under a keyed list item, fixed ID passing for deletion, and derived the next ID from the pending array. The form resets after submission and reports blank names and negative ages.
- Reviewed why a numeric zero can appear with logical AND. The learner now renders either a complete list or a standalone empty-state paragraph.
- Paused before extracting Person. Resume by asking which props it needs from Manager. Later test empty age input and decrementing at zero.

- Resumed the Person extraction exercise. The learner passed `id`, `name`, `age`, and the increment/decrement/delete handlers to `Person`, and placed `key={p.id}` on the mapped component. After correction, removed `key` from `Person`'s props and inner `<li>` because React's `key` is not passed as a regular prop. Marked extraction complete in `PROGRESS.md`. Next: ask why `key` and `id` are both needed, then revisit empty age input and preventing negative ages.
- Learner explained that a parent list supplies the key and the child component does not handle it. Clarified that keys identify sibling items in a rendered list, rather than being required for every repeated component use. Marked key understanding complete; next inspect what clearing the age input does to `valueAsNumber`.
- The learner initially compared the age to `NaN` and added form-draft checks to the person handlers. Explained why `NaN` needs `Number.isNaN` and that the row handlers update stored person ages, not the form draft. The learner updated the submit guard to `age < 0 || Number.isNaN(age)` and removed the unrelated checks. Marked the guard implemented in `PROGRESS.md`; browser verification and preventing decrement below zero remain.
- Learner tested a valid name with a blank age in the browser; it showed the age error and did not append the person. Marked browser verification complete. Next exercise: prevent decrementing a stored person's age below zero.
- Learner added a ternary clamp in `decrementAge` that returns zero when subtracting one would make the age negative. Source review confirms the logic; browser verification at zero is still pending.
- Learner tested a person at age zero and confirmed decrement leaves the age at zero. Marked the clamp check complete. People Manager edge cases are done; next choose a review task from the official Part 1 exercises.

### Course Information exercise started

- Began official Full Stack Open exercise 1.1: Course Information. Learner wrote `Header({ course })` and rendered it twice with different literal values.
- The code was first saved over the People Manager file in `part1/bareTest/src/App.jsx`. The learner moved the Header exercise to the intended `part1/app/src/App.jsx`; People Manager is still present in `bareTest`.
- Current source-review checkpoint: Header is correct; `App` still passes two literal values and the `useState` import is unused. Next ask the learner to define one course value in `App` and pass it to one `Header`, then proceed to Content and Total.
- Learner updated App to define one course value and pass it to a single Header. Marked the Header step complete; suggested `const` instead of `let` because the value is not reassigned. Next: build Content from part props.
- Learner built `Content({ contents })`, with App passing an array of three `{ name, count }` objects. Content renders all three entries. Marked the Content step complete; next build `Total` from the same data.
- Learner added `Total({ contents })`, summed the three counts, and rendered it below Content. Source review confirms expected value 6. Marked the Total implementation complete; next verify the result in the browser before starting exercise 1.2.
- Learner confirmed the browser displays all three parts and total 6. Marked exercise 1.1 complete in `PROGRESS.md`. Next: exercise 1.2, extract a `Part` component and render three instances from `Content`.
- Learner defined `Part({ name, count })`; an extra map over the parts for Header was removed, restoring a single course Header. Marked the Part definition complete; next replace Content's repeated headings with three Part instances.
- Learner refactored Content to render three Part instances with the corresponding name/count props. Marked the source refactor complete; next verify the page in the browser.
- Learner confirmed the browser still shows all three parts and total 6 after the refactor. Marked Course Information 1.2 complete; check how the current array-of-objects code relates to the next official exercise before proceeding.
- Since the current app already uses an array of objects, note that this is ahead of the official sequence. Next practice exercise 1.3's three separate part objects, then rebuild the array in 1.4.

## 2026-12-21

- Completed Course Information 1.3. The learner passed three separate objects to Content and Total, destructured the props, and confirmed all three parts and total 6 in the browser. Next, rebuild the array for 1.4.
- Completed 1.4 with keyed map and reduce starting at zero. Reviewed empty arrays with and without an initial value. Learner confirmed all three parts and total 6 in the browser. Next is the course object in 1.5.
- Completed 1.5. Learner explained why passing only the needed props makes components easier to manage, refactored Header, Content and Total, and verified the name, three parts and total 6 in the browser. Next is Unicafe 1.6.
- Completed Unicafe 1.6 in part1/app/src/Unicafe.jsx. Learner explained passing a setter versus calling it and verified independent counts on all three buttons. Next, derive statistics from state.
- Completed Unicafe 1.7. Learner derived statistics from the counters, guarded division by zero with ternaries and confirmed 4 total, 0.25 average and 50% positive for 2 good, 1 neutral and 1 bad. Next, extract Statistics.
- Completed Unicafe 1.8. Learner kept state in Unicafe, moved calculations and output into Statistics, removed duplicate calculations and confirmed the browser still works. Next is conditional rendering for zero feedback.
- Completed Unicafe 1.9. Learner explained why the early return makes both ternaries unnecessary and verified the empty state and first Good vote in the browser. Next, extract Button and StatisticLine.
- Completed Unicafe 1.10. Learner passed click callbacks to Button, extracted StatisticLine and confirmed all buttons and statistics work in the browser. Next, render each statistic as a table row.
- Completed Unicafe 1.11. Learner rendered six StatisticLine rows inside tbody and confirmed all values update without console warnings. Next is random anecdote selection in 1.12.
- Completed Anecdotes 1.12. Learner stored the selected index in state, used Math.floor with Math.random and the array length, and confirmed random selection in the browser. Next, track votes per anecdote.
- Completed Anecdotes 1.13. Learner used a functional updater and map to increment only the selected index and verified independent counts after switching anecdotes. Next, derive the most-voted anecdote.
- Completed Anecdotes 1.14 and all Part 1 exercises. Learner derived the leading index with Math.max and indexOf, corrected the displayed vote count and confirmed the leader stays accurate when switching anecdotes. Next, Part 2 collections and modules.
- Paused for the night before answering the Part 2 recall question about React list keys. Resume there before starting any Part 2 code.
- Started Part 2. Reviewed stable keys and mapped exercises to the count prop. Learner verified both parts and total 17 in the browser. Next, extract Course for 2.1.
- Completed 2.1. App passes the course object to Course, which renders Header, Content and Total. Browser still shows 17. Next, test the existing total with another part.
- Completed 2.2 and 2.3. Adding a third part with 14 exercises updated the browser total to 31 using the existing reduce calculation. Next, render multiple courses.
- Completed 2.4. Learner used nested maps with stable IDs and confirmed two courses with three parts and a total of 6 each. Next, extract the Course module.
- Completed 2.5. Learner moved Course and its children into Course.jsx, imported the default export in App.jsx and verified both totals remained 6. Next, Phonebook 2.6.
- Completed 2.6. Learner explained the empty-array ID fallback and confirmed new names appear and the input clears. Next, check for duplicate names.
- Completed 2.7. Reviewed the duplicate guard using some, a named alert and an early return before ID generation. Learner connected the alert value to React state snapshots. Next, add phone numbers.
- Phonebook 2.8 stores trimmed names and numbers. Learner confirmed that surrounding spaces no longer bypass duplicate detection. Empty-field guards still need to check the trimmed values.
- Completed 2.8. Both guards now check trimmed values. Learner confirmed a whitespace-only name is rejected. Next, filter contacts by name.
- Completed 2.9. Learner verified that ARTO finds Arto Hellas and clearing the search restores all contacts in a single filtered list. Next, extract Filter and PersonForm.
- Completed 2.10 and Part 2b. Learner extracted Filter and PersonForm, kept state in Phonebook and verified adding, duplicate rejection and filtering in the browser. Next, Part 2c on loading contacts from a server.

## 2026-12-22 — Part 2c, asynchronous requests

- Explained why refreshing the page resets contacts stored in React state. Prior experience includes writing an HTTP server in C.
- Reviewed nonblocking requests, promises, nested microtasks and zero-delay timers. Correctly predicted A D C B when C was a fulfilled promise callback and B was a timer.
- Compared a pending fetch with an already fulfilled promise. The ordering of the fetch callback and timer needs another recall check. Server setup has not started.
- Paused before pushing. Resume with “Does JavaScript wait for all pending promises to settle before running a ready timer, or does it drain the queued microtasks?”
- Practiced fetch response headers versus body parsing, promise chaining and await. Installed JSON Server, verified three contacts in db.json and confirmed server startup on port 3001. Next, inspect GET /persons.
- Verified GET /persons returns an array and discussed how top-level JSON resources map to routes. Installed Axios and corrected getPersons to await the response before reading response.data. The helper is uncalled and untested. Paused before useEffect at the question of what calling it during render would do when typing in search.
- Phonebook 2.11 loads three contacts after refresh. Learner passed setPersons into getPersons from a mount effect. The initial state still includes a hardcoded Arto contact. Next, initialize with an empty array.
- Completed 2.11. Learner removed the placeholder and explained that getPersons replaces the initial empty array with the server response. Next, persist new contacts with POST.
- Completed 2.12. Learner appends the server-created contact, clears inputs only after a successful POST and verified persistence after refresh. Next, extract GET and POST into a service module.
- Completed 2.13. Extracted GET and POST into services/persons.js and fixed double access to response.data. Learner verified that local duplicate checks ignore case and surrounding spaces and identified the server as responsible for enforcing uniqueness. Next, delete contacts by ID.
- Completed 2.14. Learner passed the person into the delete button and awaited DELETE before refreshing the list. Cancel preserved the contact and confirmed deletion persisted after reload. Next, update existing phone numbers.
- Completed 2.15 and Part 2d. Learner confirmed a PUT update persisted after refresh without creating a duplicate. Next, show temporary success notifications in 2.16.
- Paused during 2.16 before pushing. Source review confirmed conditional rendering and a five-second timeout after a successful addition. Styling, update feedback and browser testing remain. Resume with the timer question. James is added at 0 seconds and Alice at 3 seconds. What happens to Alice’s notification when James’s timer fires at 5 seconds?

## 2026-12-23

- Exercise 2.16. Learner used useRef and clearTimeout in a shared notification helper for additions and updates. Browser test confirmed the second message lasts five full seconds. Next, style the notification.
- Paused after introducing JSX `className`. Resume by replacing the bold element with a conditional notification div. CSS and visual verification remain open.

## 2026-12-25

- Completed 2.16. Learner imported Phonebook.css, conditionally rendered the notification div and verified the styled message disappeared after five seconds. Next, handle a missing contact during an update.
- Completed 2.17. Two-tab testing confirmed a red 404 notification and removal of the stale contact after correcting p.name.id to p.id. Next, country search.
- Paused during 2.18. Learner explained why derived results update on every render. Browser checks showed that `land` was too broad, `United` produced a list, `Philippines` showed a name and `asdfgh` returned no matches. Next, inspect the Philippines response before expanding RenderSingularCountry.

## 2026-12-30

- Completed 2.18. Used Object.values for languages and stable keys for both lists. Learner verified the Philippines name, flag, languages, capital and area without console warnings. Next, add Show buttons to multiple matches.

## 2026-12-31

- Completed 2.19. Field calls the search setter with the full country name. Learner confirmed Show updates the input and displays details. Next, add capital weather.
- Exercise 2.20. Learner fetched Open-Meteo data using capital coordinates and verified temperature and wind updates for Manila and Tokyo. Next, map weather_code to an icon.
- Expanded the Countries weather map to 29 Open-Meteo codes. Lookup tests, fallback and production build passed. Browser icon check remains.
- Completed 2.20 and all 20 Part 2 exercises. Learner confirmed the icon appears beside the temperature across countries. Next, Part 3 Node.js and Express.
- Started Part 3a. Learner confirmed experience implementing a C socket server. Paused after reading the Node HTTP example, before explaining how Node selects the request handler. No backend project started.
- Built and tested a raw Node HTTP server on port 3002. Learner routed GET paths, returned 404 for unknown paths, inspected the raw HTTP POST format, and read a POST body from request stream chunks with `data` and `end` events. Next, introduce Express.
- Installed Express in `part3`, created `express-server.js`, and verified `/about` returns 200 while `/unknown` returns Express’s default 404 response. Next, practice route parameters.
- Built an Express Phonebook API with `/api/persons` collection and ID routes, `express.json()`, POST creation, generated IDs, and `400` validation for missing name or number. A GUI HTTP client confirmed `201 Created` and the `400` JSON error. Next, add duplicate-name protection with `409 Conflict`.
- Completed the in-memory Express Phonebook CRUD API. Added case-insensitive, trimmed duplicate-name validation with `409`, immutable PUT updates, and DELETE handling with `404` and successful completion responses. Learner tested the routes successfully. Next, practice middleware and request logging.
- Added custom Express request-logging middleware. Learner explained that middleware can process a request and that `next()` passes control to the next matching handler. Verified `GET /api/persons` logged and returned `200` JSON. Paused before installing `morgan`.
- Installed Morgan and compared its `tiny` and `dev` formats. Learner verified `dev` logs for both `200` and `404` responses, including method, path, status, response time, and size. Next, connect the backend to the frontend and serve the built React application.
- Built the React frontend, served `part1/app/dist` through Express static middleware, switched `main.jsx` to `Phonebook.jsx`, and changed the Axios service to the same-origin `/api/persons` endpoint. Browser rendered the Phonebook successfully through the backend.
- Verified the end-to-end POST flow through the served Phonebook UI. The new person appeared, Morgan logged a successful `201` request, and refresh preserved the record while the server remained running.
- Verified PUT and DELETE end to end through the served Phonebook UI. Morgan logged the update and deletion requests, and refreshing showed the expected final list.
- Refactored all Phonebook CRUD routes into `part3/routers/persons.js`, mounted under `/api/persons`. Learner tested routed PUT and DELETE operations with `curl`, including the expected `200` and `404` responses.
- Started a fresh `part3-2` full-stack project. Connected the Vite frontend to Express during development with CORS, then built React and served `frontend/dist` from Express so the UI and `/persons` API share port 3002. Confirmed the production build renders.
- Refactored `part3-2/backend` into a router and controller structure. `routers/persons.js` maps endpoints to named controller functions, while `controllers/persons.js` handles CRUD logic, validation, and `/info`. Verified the complete API after the refactor.
- Extracted the in-memory Phonebook data into `models/persons.js` with functions for reading, finding, creating, and deleting records. Controllers now use the model as the single source of truth. Next, replace the model with MongoDB persistence.
- Paused before installing Mongoose for the MongoDB transition. Resume by running `npm install mongoose` from `part3-2/backend`, then replace the in-memory model operations with database-backed functions.
