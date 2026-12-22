# Part 1 React playground

All three exercise series were checked in the browser.

| Exercises | Component | Practice |
|---|---|---|
| 1.1–1.5 | [Course Information](src/Course.jsx) | Props, lists and totals |
| 1.6–1.11 | [Unicafe](src/Unicafe.jsx) | State, callbacks and statistics tables |
| 1.12–1.14 | [Anecdotes](src/Anecdotes.jsx) | Random selection, immutable votes and the leading anecdote |

## Running the Phonebook

After cloning, run `npm ci` in `part1/app`. Open two terminals in that directory.

1. Start the API with `npx json-server db.json --port 3001` and check [the contacts](http://localhost:3001/persons).
2. Start React with `npm run dev` and open the URL printed by Vite.

The [service module](src/services/persons.js) uses port 3001. Creating, editing or deleting a contact changes [db.json](db.json).

[main.jsx](src/main.jsx) renders [App](src/App.jsx), which now displays [Phonebook](src/Phonebook.jsx) for Part 2. Unicafe and Anecdotes can each be imported directly as `App`. The extracted Course component needs a `course` prop with a name and parts array.

## Notification check

Add a contact and update its number within five seconds. The update message should last five seconds from the update. Once styling is in place, check that no empty notification box remains.
