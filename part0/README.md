# Part 0 — Set up a React project

This repository's Part 0 is a practical setup primer for Node.js, npm, and React. It is separate from the official Full Stack Open Part 0, which covers general web development.

The goal is to understand what each setup command creates and how a React app gets from source files to a page in your browser. The official Full Stack Open Part 1 also starts its React work with Vite: [Introduction to React](https://fullstackopen.com/en/part1/introduction_to_react/).

To run the completed exercises after cloning, follow the [Part 1 app instructions](../part1/app/README.md#running-the-phonebook). The Phonebook uses two development processes, Vite and JSON Server. The setup walkthrough below is for creating a fresh project.

## 1. Install and check Node.js

Node.js runs JavaScript outside a browser. npm is the package manager and command line tool that comes with Node.js. We'll use Node to run Vite locally, and npm to create the project, install libraries, and run project scripts.

Install a supported Node.js LTS release using the official [Node.js download page](https://nodejs.org/en/download) or a Node version manager. Current Vite requires Node.js 20.19+ or 22.12+; check Vite's [current guide](https://vite.dev/guide/) if an install reports a version problem.

Open a terminal and check the installed commands:

```bash
node --version
npm --version
```

`node` and `npm` are command line programs. The version flags print their installed versions. If either command is not found, install Node.js and open a new terminal.

## 2. Create a React project with Vite

Run these commands from the repository root (`FSOReview`):

```bash
npm create vite@latest part0/react-starter -- --template react
cd part0/react-starter
npm install
npm run dev
```

If your terminal is already inside `FSOReview/part0`, use `react-starter` as the project path instead of `part0/react-starter`:

```bash
npm create vite@latest react-starter -- --template react
```

The commands above create a fresh JavaScript starter. The learner tried the TypeScript scaffold and later set up React manually in [Part 1](../part1/README.md). This folder currently contains only the setup guide.

What each command does:

- `npm create vite@latest ...` runs Vite's project generator. `part0/react-starter` is the new project directory; `--template react` chooses the JavaScript + React starter. With npm 7 and later, the extra `--` passes the template option to the generator.
- `cd ...` changes the terminal's current directory. npm commands should be run inside the project that owns the `package.json` being used.
- `npm install` reads `package.json` and `package-lock.json`, downloads the needed packages into `node_modules/`, and writes/updates the lockfile as needed.
- `npm run dev` runs the project's `dev` script, which starts Vite's development server. Keep this terminal open and visit the local URL it prints, usually `http://localhost:5173/`. Stop it with Ctrl+C.

If the generator asks questions instead of using the flags, choose **React** and **JavaScript**. If it offers to install dependencies and start the server, choose that or do the `npm install` and `npm run dev` steps yourself.

## 3. Read the generated project

The important files are:

- `package.json`: project metadata, dependency lists, and named scripts.
- `package-lock.json`: exact dependency tree selected by npm. Commit it so another clone can reproduce the installation.
- `node_modules/`: downloaded dependencies. This is generated locally and should not be committed; this repo's `.gitignore` excludes it.
- `index.html`: browser page shell. It contains the root element React will fill and points to the JavaScript entry module.
- `src/main.jsx`: starts React and renders the top-level `App` component into the HTML root element.
- `src/App.jsx`: the main component you will edit.
- `vite.config.js`: Vite configuration, including React support in the generated template.

Replace the contents of `src/App.jsx` with:

```jsx
function App() {
  return <h1>Hello from React</h1>
}

export default App
```

Save the file and check the browser. Vite serves the app and updates the page when source files change. JSX is source syntax; Vite transforms it into JavaScript the browser can execute.

## 4. Understand the npm package commands

### Project creation and initialization

```bash
npm create vite@latest my-app -- --template react
```

Runs a project generator. It creates a ready-to-use file structure and `package.json` for you.

```bash
npm init -y
```

Creates a basic `package.json` in the current directory. `-y` accepts the default answers. This is useful when assembling a small project yourself; it does not install React or Vite.

### Installing packages

```bash
npm install
npm install react react-dom
npm install -D vite @vitejs/plugin-react
npm uninstall some-package
```

- `npm install` installs the dependencies already declared by this project.
- `npm install react react-dom` installs runtime libraries and adds them to `dependencies` in `package.json`.
- `npm install -D ...` installs development tools and adds them to `devDependencies`.
- `npm uninstall ...` removes a package from the installation and the package manifest.

React and React DOM are used by the app. Vite and its React plugin are tools used while developing/building the app. npm installs packages from the npm registry unless configured otherwise.

### Running scripts

In `package.json`, a Vite project has scripts similar to:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

`npm run <name>` runs the matching command from the `scripts` section. For example, `npm run dev` runs the local Vite binary. `npm run` with no script name lists available scripts. npm makes installed project binaries available to scripts, so you usually don't need to install Vite globally.

## 5. Optional: assemble a tiny project manually

The Vite generator is the convenient path. To see the package setup more explicitly, make a separate empty folder and assemble the minimum React + Vite app:

```bash
mkdir part0/manual-react
cd part0/manual-react
npm init -y
npm install react react-dom
npm install -D vite @vitejs/plugin-react
```

`npm install` adds `dependencies` and `devDependencies` with the versions it selected. Edit the generated `package.json` to add a top-level `"type": "module"` property and the `"scripts"` object shown above. Keep the `name`, `version`, `dependencies`, and `devDependencies` fields npm already wrote.

Create the source directory before adding the source files:

```bash
mkdir src
```

Create `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

Create `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Manual React</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Create `src/main.jsx`:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

Create `src/App.jsx`:

```jsx
function App() {
  return <h1>Hello from a manually assembled React app</h1>
}

export default App
```

Then start it from `part0/manual-react`:

```bash
npm run dev
```

This manual route shows the separate roles: React/React DOM render the UI; Vite serves and transforms the source; npm records and installs the packages; Node runs the Vite tool.

## 6. Build and preview

Once the development app works, stop the dev server with Ctrl+C and run:

```bash
npm run build
npm run preview
```

`build` creates production-ready files in `dist/`. `preview` serves that built output locally so you can inspect it. It is a local preview, not a deployment.

## 7. What to keep in Git

Commit your source files, `package.json`, and `package-lock.json`. Do not commit `node_modules/` or generated `dist/`; npm can reinstall dependencies from the manifests, and Vite can rebuild `dist/`.

On another computer, clone the repo, enter the app folder, install dependencies, and start the server:

```bash
cd part0/react-starter
npm install
npm run dev
```

## Setup troubleshooting

- **`node` or `npm` not found:** install Node.js, then restart the terminal.
- **Vite reports an unsupported Node version:** check `node --version` and install a version allowed by the current Vite guide.
- **`Missing script: dev`:** confirm you are in the Vite project folder and that `package.json` has a `dev` script.
- **`vite: command not found`:** run `npm install` from the folder containing the app's `package.json`.
- **Port 5173 is already taken:** use the alternate local URL Vite prints, or stop the other server.
- **A blank page or compile error:** inspect both the terminal running Vite and the browser developer console.

## Check your understanding

Without looking back, explain what each of these does and which folder you run it from:

1. `npm create vite@latest ...`
2. `npm install`
3. `npm install -D vite`
4. `npm run dev`
5. `npm run build`

Then create the Vite app yourself and change the heading. You can ask Codex to quiz you one command at a time.
