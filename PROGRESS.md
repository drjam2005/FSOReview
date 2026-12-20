# Review progress

Update this page as you review. Mark a topic complete when you can explain it and reproduce a small example without copying the course.

## Part 0 — Set up a React project

- [x] Check Node.js and npm versions — Node `v26.13.0`, npm `12.2.2` (checked from `part0/`)
- [x] Scaffold a React app with Vite — tried the TypeScript template and reviewed template selection
- [ ] Explain `package.json`, `package-lock.json`, and `node_modules`
- [x] Run Vite and edit a component in the manual Part 1 projects
- [x] Explain runtime dependencies and dev dependencies
- [ ] Build and preview the app
- [ ] Recreate the setup on another computer

## Part 1 — Introduction to React

- [x] Components and JSX — wrote a function component returning JSX
- [x] Props and component composition — passed different `name` props to repeated `Greeting` components
- [x] State and event handlers — counter renders currentCount and increments with a functional update.
- [x] Explained why each Counter instance has independent state.
- [x] Conditional rendering — used derived values, fragments, `&&`, and a ternary.
- [x] Lists — mapped objects to JSX with unique ID keys and repeated display names.
- [x] Built a controlled input with separate draft and submitted values
- [x] Set up React manually in `part1/bare-react`, started Vite, and confirmed the heading in the browser
- [x] Handle form submission with `onSubmit` and `preventDefault()` and reset without submitting
- [x] Trace state snapshots and queued updates and identify changed object references
- [x] Build People Manager with immutable add, delete, and age updates, validation messages, and an empty-list fallback
- [x] Extract a Person component from Manager and pass data and handlers as props
- [x] Explain that React uses list keys to track sibling items and does not pass `key` as a regular prop
- [x] Guard against an empty age input with `Number.isNaN(age)` in the submit handler
- [x] Verify blank-age validation in the browser — valid name plus empty age shows the age error and adds no person
- [x] Clamp decrement updates to a minimum age of zero with a conditional expression
- [x] Verify the decrement clamp at zero in the browser — added a person at age zero and confirmed decrement leaves it at zero
- [ ] Practice debugging React applications in browser developer tools
- [ ] Review the Part 1 exercises
- [x] Exercise 1.1 Course Information — rendered three parts and verified the total in the browser
- [x] Exercise 1.1 — Header receives the course value from App through props
- [x] Exercise 1.1 — Content receives three `{ name, count }` objects from App and renders them
- [x] Exercise 1.1 — Total sums the three exercise counts and renders below Content
- [x] Exercise 1.1 — Verify the page displays the expected total in the browser — displayed 6
- [x] Exercise 1.2 — Define a reusable `Part` component with `name` and `count` props
- [x] Exercise 1.2 — Have Content render three Part components with matching name/count props
- [x] Exercise 1.2 — Verify the refactored Content in the browser — all three parts and total 6 still render
- [ ] Exercise 1.3 — Represent each part as its own object
- [ ] Exercise 1.3 — Pass the separate objects through Content and Total
- [ ] Exercise 1.4 — Combine the part objects into an array and update components

## Part 2 — Communicating with server

- [ ] Rendering collections and modules
- [ ] Working with forms
- [ ] Getting data from a server
- [ ] Altering data on the server
- [ ] Adding styles to React applications
- [ ] Review the Part 2 exercises

## Part 3 — Programming a server with NodeJS and Express

- [ ] Node.js and Express basics
- [ ] Deploying an app to the internet
- [ ] Saving data to MongoDB
- [ ] Validation and ESLint
- [ ] Review the Part 3 exercises

## Review log

| Date | Topic | What I can explain from memory | What to revisit |
| --- | --- | --- | --- |
| 2026-12-19 | Components, props, state, and local setup | Components return JSX; props are inputs; state changes over time; React uses `useState`; Vite runs the dev server | Finish the counter and run it in the browser; deepen recall of state and event handlers |
| 2026-12-19 | Part 0 environment check | Ran `node --version` and `npm --version`; Node `v26.13.0`, npm `12.2.2` | Create the React app with Vite from the current `part0/` directory |
| 2026-12-19 | Repo documentation and app inventory | Found a separate Vite + React starter with dependencies at `part1/app/`; Part 0 app remains uncreated | Resume the interactive Part 0 walkthrough after the user pushes |
| 2026-12-20 | Manual React setup and People Manager | Controlled forms, immutable updates, and conditional rendering | Extract Person and test age validation |
| 2026-12-20 | Person component extraction | Extracted a row component with person data and update/delete callbacks; keyed each mapped component by ID | Handle empty age input and prevent negative ages |
| 2026-12-20 | React keys | Explained that the parent list supplies a key and the child doesn't consume it | Remember keys are needed for mapped sibling lists; now inspect empty number input behavior |
| 2026-12-20 | Course Information 1.1 implementation | Header and Content receive props; Total sums three counts and is rendered after Content | Run the app and verify the total in the browser |
| 2026-12-20 | Course Information 1.1 verified | Browser displayed all three parts and the expected total of 6 | Extract a `Part` component for exercise 1.2 |
| 2026-12-20 | Part component defined | Wrote `Part({ name, count })` and kept the course Header separate | Replace Content's repeated headings with three Part instances |
| 2026-12-20 | Content uses Part components | Replaced repeated headings with three Part instances and passed each part's name/count | Verify the refactored page in the browser |
| 2026-12-20 | Course Information 1.2 verified | Browser still shows all three parts and total 6 after Content was refactored to Part components | Continue with exercise 1.3 |
| 2026-12-20 | Blank age validation | Added a `Number.isNaN(age)` guard before adding a person and removed draft-age checks from person handlers | Verify the blank-input case in the browser; guard decrement at zero |
| 2026-12-20 | Blank age validation checked | Confirmed the browser shows the age error and does not append the person when age is blank | Prevent decrementing below zero |
| 2026-12-20 | Decrement clamp added | Added a conditional update that returns zero instead of a negative age | Verify clicking decrement at zero in the browser |
| 2026-12-20 | People Manager age edge cases | Verified blank ages are rejected and decrementing at zero stays at zero | Review the official Part 1 exercises |

See [STUDY_LOG.md](STUDY_LOG.md) for the session history and code attempts.
