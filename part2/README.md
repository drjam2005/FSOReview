# Part 2 — Communicating with server

Course: [Full Stack Open Part 2](https://fullstackopen.com/en/part2)

## Resume here

Exercises 2.1–2.20 are complete. [Phonebook](../part1/app/src/Phonebook.jsx) loads contacts on mount and persists additions, updates and deletions through [the service module](../part1/app/src/services/persons.js).

[Countries](../part1/app/src/Countries.jsx) displays capital weather and icons. Browser checks passed for Manila and Tokyo. The [weather service](../part1/app/src/services/weather.js) uses Open-Meteo. All 29 mapped weather codes and the fallback passed lookup checks. Continue with [Part 3a](../part3/README.md#resume-here).

Part 3 has started with a raw Node server and `part3/express-server.js`. The Express server currently exposes a small in-memory Phonebook API. Its next task is duplicate-name validation.

## Event loop practice

```js
console.log("A")
fetch("http://localhost:3001/persons").then(() => console.log("B"))
setTimeout(() => console.log("C"), 0)
console.log("D")
```

Assume the request succeeds. A and D run synchronously. The timer and response can become ready in either order, so both A D C B and A D B C are possible. With `Promise.resolve()` in place of `fetch(...)`, the order is A D B C.

A microtask checkpoint runs queued callbacks until the queue is empty, including callbacks added by other microtasks. A pending request queues its fulfillment callback only once its promise fulfills.

Track exercises in [PROGRESS.md](../PROGRESS.md) and milestones in [STUDY_LOG.md](../STUDY_LOG.md).
