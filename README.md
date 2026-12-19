# Full Stack Open Review: Parts 1–3

A personal, portable workspace for reviewing Full Stack Open. The goal is to rebuild understanding by writing code, explaining decisions, and revisiting ideas from memory.

For Codex continuation context, see [CODEX_README.md](CODEX_README.md). The repository guidance in `AGENTS.md` asks Codex to read it and maintain the study journal.

## Course material

- [Part 0: Set up a React project](part0/README.md) (this repo's setup primer; the official Part 0 is a separate web fundamentals section)
- [Part 1: Introduction to React](https://fullstackopen.com/en/part1)
- [Part 2: Communicating with server](https://fullstackopen.com/en/part2)
- [Part 3: Programming a server with NodeJS and Express](https://fullstackopen.com/en/part3)

Use the official course pages as the source of truth for instructions. Keep your own notes and exercise implementations here; avoid copying large sections of the course text.

## How to use this repo

1. Start with the next unchecked item in [PROGRESS.md](PROGRESS.md).
2. Try to recall the idea before reading, then work through a small example from scratch.
3. Put code in the matching `partN/` folder and short explanations or questions in `notes/`.
4. Keep [STUDY_LOG.md](STUDY_LOG.md) as a repo-cloned record of review prompts, attempts, feedback, and decisions; update it as each study exchange happens.
5. Update the tracker when you can explain and use the idea without following a tutorial.
6. Commit and push your progress so you can clone the repo on another computer and continue.

Each part folder has a README to record what you reviewed and exercises you want to redo. Add projects or exercises beneath that folder as you go.

The repo's Part 0 setup walkthrough is in `part0/`. A Vite + React playground already exists at `part1/app`; its dependencies are installed, but its dev server has not yet been confirmed running. The separate Part 0 Vite app has not been created yet.

## Review approach

I can help by quizzing you, explaining concepts from first principles, reviewing your solutions, and giving hints before full solutions. We can work through one topic at a time and adjust the pace as we see what comes back quickly.

## Portability

This repo stores your notes, code, and progress in Git. When you move computers, push your changes to your Git remote, then clone that remote on the other PC. Install the runtime and dependencies for whichever exercise you resume; dependency folders such as `node_modules` are intentionally excluded.
