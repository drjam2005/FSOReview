# Notes

Put cross-part notes, explanations in your own words, and questions here. Prefer concise summaries, examples, and links back to the official course material.

The current learning snapshot is in [`../CODEX_README.md`](../CODEX_README.md); use [`../STUDY_LOG.md`](../STUDY_LOG.md) for the chronological review record.

## Part 1 patterns to reuse

- [Unicafe](../part1/app/src/Unicafe.jsx) stores the three counters and derives the statistics. Returning early when the total is zero avoids dividing by zero.
- [Anecdotes](../part1/app/src/Anecdotes.jsx) uses `map` to create a new votes array. The selected index and the leading index can differ, so each display reads its own count.
- [Course Information](../part1/app/src/Course.jsx) is the starting example for the Part 2 list review.

## Part 2 patterns to reuse

- The [Axios service](../part1/app/src/services/persons.js) returns the response body for GET, POST and PUT. Reading `data` again in React previously appended `undefined`. DELETE returns the status.
- [Phonebook](../part1/app/src/Phonebook.jsx) waits for DELETE before fetching the list again. A successful PUT replaces the matching contact by ID using `map`.
- A local duplicate check gives quick feedback. Concurrent writes still need server-side uniqueness enforcement.
- The timer ID lives in `useRef` across renders. Cancelling the previous timeout gives the latest message a full five seconds.
- JSX uses `className="notification"` for the CSS selector `.notification`. An empty styled element can still display a border and padding.

## Country search

[Countries.jsx](../part1/app/src/Countries.jsx) stores the country array and search text. Filtering during render keeps results current when either changes. The [Axios service](../part1/app/src/services/countries.js) returns `response.data`, so the component receives the array when the promise fulfills.

## From the browser to the server

The [Phonebook service](../part1/app/src/services/persons.js) sends HTTP requests from the browser. [Part 3a](../part3/README.md#resume-here) follows a request on the server side. Compare the Node example with the C sequence `socket()`, `bind()`, `listen()` and `accept()`.

The Express practice server uses `express.json()` to parse JSON request bodies, returns `201` for successful creation, `404` for missing resources, and `400` for incomplete input. Duplicate handling is still pending.
