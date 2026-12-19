# Codex study context

Read this file at the start of a study session, then check `PROGRESS.md`, `STUDY_LOG.md`, and the current files in the relevant `partN/` folder. This is a snapshot for resuming work; the study log contains the session history.

## Learner and goal

- The learner is reviewing Full Stack Open Parts 1–3 from the beginning and considers themself a fast learner, but currently remembers little of the material.
- Keep the repository focused on study notes, exercises, review code, and portable progress.
- Teach interactively: ask one manageable recall or coding question at a time, respond to the learner's attempt, give targeted hints/explanations, then choose the next step based on what they demonstrate.
- Be encouraging and matter-of-fact about forgotten material. Rebuild from fundamentals without implying they should already remember it.

## Progress snapshot — 2026-12-19

### Repo's Part 0 setup primer

- Created `part0/README.md` covering Node/npm, a Vite React scaffold, npm commands, project files, a manual setup route, build/preview, portability, and troubleshooting.
- This is the repo's setup primer, distinct from official Full Stack Open Part 0.
- Learner clarified they want Codex to walk them through it interactively, not just provide a guide. Proceed one small step at a time and update the Part 0 checklist as they demonstrate understanding.
- Environment check completed from `part0/`: Node `v26.13.0`, npm `12.2.2`.
- A separate Vite + React starter exists at `part1/app/`, with `node_modules/` installed. Its dev server has not been confirmed running. It is the Part 1 playground, not the Part 0 setup project.
- The Part 0 app `part0/react-starter/` has not been created. The learner is pausing to push the current repo updates.
- When they resume, continue with the scaffold command from `part0/`: `npm create vite@latest react-starter -- --template react`. Wait for the command output before giving the next step.

### Part 1

- **Components and JSX:** demonstrated basic function component syntax, JSX return, and composition (`<Greeting />` used more than once).
- **Props:** successfully wrote `Greeting({ name })` and passed different names from `App`.
- **State and events:** understands at a high level that state is changeable component data. Successfully attempted `useState(0)`, a functional setter update, `onClick={increment}`, and rendering `<Counter />`.
- **Current bug to fix:** in `part1/components.jsx`, state is named `currentCount`, but the returned JSX displays `{count}`. Replace it with `{currentCount}`. The `Greeting` component was removed from the latest version of that file; reintroduce it only if useful for the next exercise.
- **Not yet reviewed:** conditional rendering, lists, forms, debugging, and the Part 1 exercises.

### Environment/setup

- Explained Node.js as a JavaScript runtime, npm as package manager and script runner, package files, `node_modules`, Vite, and the browser/runtime distinction.
- The learner asked how to test components. A Vite React app now exists at `part1/app`; its dependencies are installed, but it has not been confirmed running. The React starter code remains in `part1/app/src/App.jsx`.

## How to continue

1. User is pausing to push. When they return, resume Part 0 interactively from the Vite scaffold command; the Node/npm version check is done.
2. After the scaffold, continue one command at a time through install, inspect files, run the dev server, and edit a component.
3. When ready to resume Part 1, inspect `part1/components.jsx` and help them fix the counter bug (`count` should be `currentCount`).
4. Continue with the next Part 1 recall prompt.

## Recordkeeping

- For each study exchange, append a concise dated note to `STUDY_LOG.md` capturing the prompt/topic, learner attempt, feedback, and next step. Update `PROGRESS.md` when the demonstrated level of understanding changes.
- Keep this snapshot current when a major topic is completed or the immediate next step changes.
- Keep runnable exercises/code in the matching part folder, and preserve the learner's attempts where practical.
- Do not claim the full ChatGPT transcript is stored here: the journal is a concise study record.
