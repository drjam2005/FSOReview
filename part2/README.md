# Part 2 — Communicating with server

Course: [Full Stack Open Part 2](https://fullstackopen.com/en/part2)

## Resume here

Exercises 2.1–2.15 are complete. [Phonebook](../part1/app/src/Phonebook.jsx) loads contacts on mount and persists additions, updates and deletions through [the service module](../part1/app/src/services/persons.js).

Exercise 2.16 is in progress. The latest success message stays visible for five seconds. Next, use `&&` to render a div with `className="notification"` only when a message exists. Then style it and verify that the border disappears with the message. See [startup instructions](../part1/app/README.md#running-the-phonebook).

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
