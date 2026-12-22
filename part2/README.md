# Part 2 — Communicating with server

Course: [Full Stack Open Part 2](https://fullstackopen.com/en/part2)

## Resume here

Exercises 2.1–2.10 are complete. Part 2c is in progress. [Phonebook](../part1/app/src/Phonebook.jsx) still initializes contacts from local state on every page reload.


## Event loop practice

```js
console.log("A")
fetch("http://localhost:3001/persons").then(() => console.log("B"))
setTimeout(() => console.log("C"), 0)
console.log("D")
```

Assume the request succeeds. A and D run synchronously. The timer and response can become ready in either order, so both A D C B and A D B C are possible. With `Promise.resolve()` in place of `fetch(...)`, the order is A D B C.

A microtask checkpoint runs queued callbacks until the queue is empty, including callbacks added by other microtasks. A pending request queues its fulfillment callback only once its promise fulfills.

From `part1/app`, run `npx json-server db.json --port 3001`. The [persons endpoint](http://localhost:3001/persons) returns an array. The Axios helper is ready to test. Resume with what happens if getPersons runs during render, then introduce useEffect.

Track exercises in [PROGRESS.md](../PROGRESS.md) and milestones in [STUDY_LOG.md](../STUDY_LOG.md).
