# To-Do List

A task manager built with React and Vite. Add tasks, edit them inline, mark them done, filter the list, and clear finished work in one click.

## Features

- Add a task with the button or the Enter key. Empty input is ignored.
- Edit a task inline and save it.
- Mark a task done, which strikes it through.
- Filter the list: All, Done, ToDo.
- Delete a single task, all done tasks, or the whole list.
- Icons from Font Awesome, layout in plain CSS.

## Built with

- React 19 with hooks (`useState`)
- Vite 6
- Font Awesome

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

```bash
npm run build     # production build into dist/
npm run preview   # preview the build
```

## What I would do next

- Keep tasks in `localStorage`, so a refresh does not wipe the list.
- Give each task an `id` instead of using the array index, so delete and edit always hit the row you clicked.
- Add tests with Vitest and React Testing Library.
