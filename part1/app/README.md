# Part 1 React playground

All three exercise series were checked in the browser.

| Exercises | Component | Practice |
|---|---|---|
| 1.1–1.5 | [Course Information](src/Course.jsx) | Props, lists and totals |
| 1.6–1.11 | [Unicafe](src/Unicafe.jsx) | State, callbacks and statistics tables |
| 1.12–1.14 | [Anecdotes](src/Anecdotes.jsx) | Random selection, immutable votes and the leading anecdote |

## Running Countries

From `part1/app`, run `npm ci` after cloning, then `npm run dev`. Open the URL printed by Vite. [main.jsx](src/main.jsx) imports [Countries.jsx](src/Countries.jsx) as `App`. The [countries service](src/services/countries.js) connects directly to the Helsinki API. Try `United` for a list and select **Show**. The [weather service](src/services/weather.js) uses capital coordinates to fetch temperature, wind speed and a weather code from Open-Meteo.

## Running the Phonebook

Switch the active `App` import in [main.jsx](src/main.jsx) from `./Countries.jsx` to `./App.jsx` to display [Phonebook](src/Phonebook.jsx). Once dependencies are installed, open two terminals in `part1/app`.

1. Start the API with `npx json-server db.json --port 3001` and check [the contacts](http://localhost:3001/persons).
2. Start React with `npm run dev` and open the URL printed by Vite.

The [service module](src/services/persons.js) uses port 3001. Creating, editing or deleting a contact changes [db.json](db.json).

To revisit Part 1, import Unicafe or Anecdotes as `App`. Course requires a `course` prop with a name and parts array.

## Notification check

Add a contact and update its number within five seconds. The update message should last five seconds from the update. Check that no empty notification box remains.
