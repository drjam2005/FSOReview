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

## Next exercise

Extract a Person component for one row. First decide which props it needs. Keep the people array in Manager.

After the refactor, test adding a person, changing one age, deleting everyone, and adding again. Check what happens when the age field is cleared or the decrement button is clicked at zero.

## Other practice files

- [bare-react](bare-react/src/App.jsx) contains the first manual setup with Counter, FruitList, and NameInput.
- [components.jsx](components.jsx) contains earlier practice attempts.
- [app](app/) is the original Vite starter.