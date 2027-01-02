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
- [x] Review the Part 1 exercises (1.1–1.14)
- [x] Exercise 1.1 Course Information — rendered three parts and verified the total in the browser
- [x] Exercise 1.1 — Header receives the course value from App through props
- [x] Exercise 1.1 — Content receives three `{ name, count }` objects from App and renders them
- [x] Exercise 1.1 — Total sums the three exercise counts and renders below Content
- [x] Exercise 1.1 — Verify the page displays the expected total in the browser — displayed 6
- [x] Exercise 1.2 — Define a reusable `Part` component with `name` and `count` props
- [x] Exercise 1.2 — Have Content render three Part components with matching name/count props
- [x] Exercise 1.2 — Verify the refactored Content in the browser — all three parts and total 6 still render
- [x] Exercise 1.3 — Represent each part as its own object
- [x] Exercise 1.3 — Pass the separate objects through Content and Total
- [x] Exercise 1.4 — Combine the part objects into an array and update components
- [x] Exercise 1.5 — Group the course name and parts in one object
- [x] Exercise 1.6 — Unicafe feedback buttons and counts
- [x] Exercise 1.7 — Show total feedback, average score and positive percentage
- [x] Exercise 1.8 — Extract a Statistics component
- [x] Exercise 1.9 — Show “No feedback given” until the first vote
- [x] Exercise 1.10 — Extract reusable Button and StatisticLine components
- [x] Exercise 1.11 — Display statistics in an HTML table
- [x] Exercise 1.12 — Display a random anecdote on button click
- [x] Exercise 1.13 — Track votes for each anecdote
- [x] Exercise 1.14 — Display the anecdote with the most votes

## Part 2 — Communicating with server

- [x] Rendering collections and modules
- [x] Render parts with stable IDs and verify the total of 17
- [x] Exercise 2.1 — Extract Course and verify total 17
- [x] Exercise 2.2 — Verified the total changed from 17 to 31
- [x] Exercise 2.3 — Sum exercise counts with reduce
- [x] Exercise 2.4 — Render multiple courses
- [x] Exercise 2.5 — Extract Course into a separate module
- [x] Working with forms
- [x] Exercise 2.6 — Add names to the Phonebook with a controlled form
- [x] Exercise 2.7 — Prevent duplicate names
- [x] Exercise 2.8 — Add phone numbers to contacts
- [x] Exercise 2.9 — Filter contacts by name regardless of case
- [x] Exercise 2.10 — Extract Phonebook components
- [x] Exercise 2.11 — Load contacts from the server on mount
  - [x] Explain why reloading resets contacts held in React state
  - [x] Predict the order of synchronous logs, a fulfilled promise callback and a zero-delay timer
  - [ ] Explain how a pending fetch changes the possible callback order
  - [x] Start JSON Server with three contacts on port 3001
  - [x] Verify that GET /persons returns an array and write an async Axios helper
  - [x] Explain why requests belong outside render and test the helper in useEffect
  - [x] Load Phonebook contacts from a server
  - [x] Initialize persons with an empty array to remove the placeholder contact
- [x] Altering data on the server
  - [x] Exercise 2.12 — Save new contacts with POST
  - [x] Exercise 2.13 — Extract HTTP requests into a service module
  - [x] Exercise 2.14 — Confirm and delete contacts
  - [x] Exercise 2.15 — Confirm and update an existing contact’s number
- [x] Adding styles to React applications
  - [x] Exercise 2.16 — Show styled success notifications
    - [x] Set and render a message after POST and schedule a five-second reset
    - [x] Handle overlapping timers and successful number changes
    - [x] Render the notification div conditionally with JSX className
    - [x] Style the message and verify it in the browser
  - [x] Exercise 2.17 — Show an error when updating an already deleted contact
  - [x] Exercise 2.18 — Search countries and display details
    - [x] Fetch countries with Axios and derive matches from the search string
    - [x] Verify broad, list, single and empty search results in the browser
    - [x] Inspect the API fields and display capital, area, languages and flag
  - [x] Exercise 2.19 — Add a Show button to each country result
  - [x] Exercise 2.20 — Display weather for the selected capital
    - [x] Verify temperature and wind speed for Manila and Tokyo
    - [x] Map all 29 documented weather codes and test the fallback
    - [x] Verify the weather icon in the browser
- [x] Review the Part 2 exercises

## Part 3 — Programming a server with NodeJS and Express

- [ ] Node.js and Express basics
  - [ ] Explain how Node handles incoming requests in the [Part 3a example](part3/README.md#resume-here)
  - [x] Route GET requests and return 404 for unknown paths
  - [x] Read a raw POST body from the request stream
  - [x] Install Express and create a basic GET route
  - [x] Add parameterized routes and JSON body parsing
  - [x] Build a small in-memory Phonebook API with GET and POST
  - [x] Return 400 for incomplete POST data
  - [x] Enforce duplicate names with a 409 response
  - [x] Add PUT and DELETE routes for updating and removing persons
  - [x] Explain middleware, `express.json()`, and `next()` with a custom request logger
  - [x] Install and use Morgan request logging with `tiny` and `dev` formats
  - [x] Build the React frontend and serve it from Express
  - [x] Connect the frontend service to the Express `/api/persons` API
  - [x] Verify creating a person through the production frontend and Express API
  - [x] Verify updating and deleting people through the production frontend and Express API
  - [x] Refactor Phonebook CRUD routes into an Express Router
  - [x] Build a fresh React frontend and serve it from the Express backend on the same origin
  - [x] Separate Express route mappings from Phonebook controller logic
  - [x] Extract in-memory Phonebook data operations into a model module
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
| 2026-12-21 | Course Information 1.3 verified | Passed separate objects to Content and Total and confirmed all three parts and total 6 in the browser | Combine the objects into an array for 1.4 |
| 2026-12-21 | Course Information 1.4 verified | Rendered parts with map and summed counts with reduce. Browser showed three parts and total 6. | Build a course object for 1.5 |
| 2026-12-21 | Course Information 1.5 verified | Passed only the name or parts to each component. Browser showed the course name, three parts and total 6. | Start Unicafe 1.6 |
| 2026-12-21 | Unicafe 1.6 verified | Three buttons display independent counts using a shared increment function. | Derive statistics for 1.7 |
| 2026-12-21 | Unicafe 1.7 verified | Two good, one neutral and one bad gave 4 total, 0.25 average and 50% positive. | Extract Statistics for 1.8 |
| 2026-12-21 | Unicafe 1.8 verified | Statistics derives values from three props. Browser check passed. | Add conditional rendering for 1.9 |
| 2026-12-21 | Unicafe 1.9 verified | Guard clause handles zero votes before division. Browser check passed. | Extract Button and StatisticLine for 1.10 |
| 2026-12-21 | Unicafe 1.10 verified | Reusable buttons and statistic lines passed browser checks. | Render statistics in a table for 1.11 |
| 2026-12-21 | Unicafe 1.11 verified | All six table rows update with no console warnings. | Start Anecdotes 1.12 |
| 2026-12-21 | Anecdotes 1.12 verified | Random selection works in the browser. | Track votes per anecdote for 1.13 |
| 2026-12-21 | Anecdotes 1.13 verified | Independent vote counts persist when switching anecdotes. | Find the highest vote count for 1.14 |
| 2026-12-21 | Anecdotes 1.14 verified | Leader and count remain correct when selection changes. All 14 Part 1 exercises complete. | Part 2 collections and modules |
| 2026-12-20 | Blank age validation | Added a `Number.isNaN(age)` guard before adding a person and removed draft-age checks from person handlers | Verify the blank-input case in the browser; guard decrement at zero |
| 2026-12-20 | Blank age validation checked | Confirmed the browser shows the age error and does not append the person when age is blank | Prevent decrementing below zero |
| 2026-12-20 | Decrement clamp added | Added a conditional update that returns zero instead of a negative age | Verify clicking decrement at zero in the browser |
| 2026-12-20 | People Manager age edge cases | Verified blank ages are rejected and decrementing at zero stays at zero | Review the official Part 1 exercises |

See [STUDY_LOG.md](STUDY_LOG.md) for the session history and code attempts.
