# Codex study context

Read this file at the start of a study session, then check `PROGRESS.md`, `STUDY_LOG.md`, and the current files in the relevant `partN/` folder. This is a snapshot for resuming work; the study log contains the session history.

## Learner and goal

- The learner is reviewing Full Stack Open Parts 1–3 from the beginning and considers themself a fast learner, but currently remembers little of the material.
- Keep the repository focused on study notes, exercises, review code, and portable progress.
- Teach interactively: ask one manageable recall or coding question at a time, respond to the learner's attempt, give targeted hints/explanations, then choose the next step based on what they demonstrate.
- Be encouraging and matter-of-fact about forgotten material. Rebuild from fundamentals without implying they should already remember it.

## Progress snapshot — 2026-12-20

## Current work

People Manager remains in `part1/bareTest/src/App.jsx`. The learner confirmed the manual React setup in the browser and built a controlled form, add/delete handlers, immutable age updates, field-specific errors, an empty-list message, and a `Person` row component. Blank-age validation and the zero-age decrement clamp were verified in the browser.

The learner traced queued state updates, explained reference equality, and used spread, map, and filter. They also practiced props, keyed lists, conditional rendering, and form submission in `part1/components.jsx` and `part1/bare-react`. The Part 0 scaffold was tried locally. The manual Part 1 projects are the runnable examples to use after cloning.

The learner completed official Part 1 exercise 1.1 in `part1/app/src/App.jsx`: Header receives the course prop, Content renders the three `{ name, count }` objects, and Total adds their counts. The learner confirmed the browser displays the parts and total 6.

## How to continue

Course Information exercise 1.2 is complete: Content renders three Part components with the corresponding name/count props, and the learner confirmed the browser still shows the three parts and total 6. The current `contents` array is already the data shape introduced by exercise 1.4, so now step back to exercise 1.3 and practice separate part objects before rebuilding the array.

## Recordkeeping

- Append a concise dated note to `STUDY_LOG.md` only for meaningful milestones, changes of direction, or useful stopping points. Skip routine exchanges. Update `PROGRESS.md` when the demonstrated level of understanding changes.
- Keep this snapshot current when a major topic is completed or the immediate next step changes.
- Keep runnable exercises/code in the matching part folder, and preserve the learner's attempts where practical.
- Do not claim the full ChatGPT transcript is stored here: the journal is a concise study record.
