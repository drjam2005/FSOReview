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
