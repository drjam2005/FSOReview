# Part 1 — Introduction to React

Course: [Full Stack Open Part 1](https://fullstackopen.com/en/part1)

## People Manager

From the repository root, run the following commands. Install dependencies on the first run after cloning.

```powershell
cd part1/bareTest
npm ci
npm run dev
```

Open the local URL printed by Vite. [App.jsx](bareTest/src/App.jsx) contains the Manager component. It adds and removes people, changes ages, reports invalid fields, and shows a message when the list is empty.

The extracted `Person` row receives data and callbacks from Manager. Browser checks covered blank ages and decrementing at zero.

## Completed exercises

All 14 exercises are complete. See the [exercise app](app/README.md) for startup instructions and component links. The same Vite app now runs the [Phonebook](app/src/Phonebook.jsx) for [Part 2](../part2/README.md#resume-here), where exercise 2.16 revisits conditional rendering.

## Other practice files

- [bare-react](bare-react/src/App.jsx) contains the first manual setup with Counter, FruitList, and NameInput.
- [components.jsx](components.jsx) contains earlier practice attempts.
