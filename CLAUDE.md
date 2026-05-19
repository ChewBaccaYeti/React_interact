# React Learning Repo — CLAUDE.md

## Project Purpose

Educational React sandbox. Demonstrates hooks, props patterns, and component
architecture. Not a production app.

## Stack

- React 18, CRA (react-scripts)
- styled-components v6
- react-toastify, react-hot-toast
- prop-types (devDependency)
- craco for path aliases
- Husky + Prettier pre-commit hooks

## Path Aliases (jsconfig.json)

Imports use bare aliases, not relative paths:

```
Hooks/useEffect  →  src/Hooks/useEffect.jsx
Components/...   →  src/Components/...
utils/...        →  src/utils/...
API/...          →  src/API/...
```

## File Conventions

- Hooks: `src/Hooks/use<Name>.jsx`, default export named `Use<Name>`
- Components: `src/Components/<Name>/<Name>.jsx`
- Styled: `<Name>.styled.jsx` co-located with component
- App renders everything in `src/App/App.jsx` (class component)

## Hook Files Pattern

Each file: 1-3 sub-components showing the hook in action, combined in one
default-export component. Russian comments explaining the _why_. Bottom block
comment explains the hook concept.

## Known Bugs Fixed

- `useEffect.jsx`: fetch response validated with `Array.isArray` before
  `setUsers` and `setFilteredUsers` to prevent `.map is not a function` crash
  when mock API returns non-array
- `useReducer.jsx`: `case 'reset'` returns `{ count: initialState }` (wrong) —
  should be `return initialState`
- `Phonebook.jsx`: double if/else blocks in `addContact` both execute — remove
  lines 60–70, keep localStorage block only

## Mock API

`https://64f77a149d77540849539f7e.mockapi.io/users` — may expire. Always guard
with `Array.isArray`.

## Caveman Mode

Session uses caveman-lite by default (set by startup hook).
