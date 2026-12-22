# Part 1 React playground

All three exercise series were checked in the browser.

| Exercises | Component | Practice |
|---|---|---|
| 1.1–1.5 | [Course Information](src/Course.jsx) | Props, lists and totals |
| 1.6–1.11 | [Unicafe](src/Unicafe.jsx) | State, callbacks and statistics tables |
| 1.12–1.14 | [Anecdotes](src/Anecdotes.jsx) | Random selection, immutable votes and the leading anecdote |

From this directory, run `npm ci` after cloning, then `npm run dev`. Open the URL printed by Vite.

[main.jsx](src/main.jsx) renders [App](src/App.jsx), which now displays [Phonebook](src/Phonebook.jsx) for Part 2. Unicafe and Anecdotes can each be imported directly as `App`. The extracted Course component needs a `course` prop with a name and parts array.
