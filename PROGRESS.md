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
- [ ] Extract a Person component from Manager and pass data and handlers as props
- [ ] Test empty ages and prevent negative ages when decrementing
- [ ] Practice debugging React applications in browser developer tools
- [ ] Review the Part 1 exercises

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

See [STUDY_LOG.md](STUDY_LOG.md) for the session history and code attempts.
