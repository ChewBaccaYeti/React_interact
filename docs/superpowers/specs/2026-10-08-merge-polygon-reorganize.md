# Merge react-polygon-trainings + Reorganize React Repo

**Date:** 2026-10-08 **Status:** Draft — pending user review **Author:**
Venedykt Mitishov (with Claude)

## Goal

Extract valuable learning artifacts from the sibling repo
`react-polygon-trainings` into the main `React` repo, then reorganize the latter
around clear boundaries — hooks under `shared/hooks/`, reusable components under
`shared/components/`, feature components (`Phonebook`, `ImageFinder`,
`Feedback`) split so child components live inside their parent's folder as
subfolders. Add top-level navigation so each feature/example has its own route.
Delete the polygon repo afterward.

Guiding principles: **DRY, YAGNI, KISS**. Didactic value stays — this is a
practice/reference repo, not production.

## Scope

### In scope

1. **Import three artifacts from polygon** (file copy, no git history):
   - `Modal` with `createPortal` + Escape/backdrop handling + class lifecycle
     (from `origin/3rd-lesson-lifecycle`)
   - `Pokemon` async state machine (idle/pending/resolved/rejected) with
     `PokemonForm`, `PokemonInfo`, `PokemonDataView`, `PendingView`, `ErrorView`
     (from `origin/3rd-HTTP-requests`)
   - `Formik` form demo with Yup validation (from `origin/2nd-lecture-Formik`
     and current polygon `main`)
2. **Reorganize `src/`:**
   - New `src/shared/hooks/` — one file per custom hook, broken out from
     `useCustomHooks.jsx`
   - New `src/shared/components/` — reusable `Modal`, `ErrorBoundary`
   - New `src/Examples/` — holds new polygon artifacts + relocated `src/props/*`
   - `HOOKS` registry extracted from `hooksProvider.jsx` into
     `src/Hooks/registry.js`
   - `Phonebook.jsx` split: `AddContactForm/`, `ContactList/` (with
     `ContactItem/` child), `Filter/`, `PopUp/` as subfolders
   - `ImageFinder` logic extracted into `useImageSearch` custom hook
3. **Add routing + header navigation:**
   - `react-router-dom` v6 (already installed)
   - `Header` component with nav links
   - `/` → `HooksProvider` (home)
   - `/examples` → polygon artifacts + props demos (tabbed or sectioned)
   - `/phonebook`, `/image-finder`, `/feedback` → feature routes
4. **Dead code prune:**
   - Remove unused deps: `@reduxjs/toolkit`, `react-helmet`, `@craco/craco`,
     `react-hot-toast` (if duplicates `react-toastify`)
   - Remove unused imports (`ToastContainer` in `App.jsx` if truly unused)
   - Deduplicate `useMediaQuery` (two copies today: `Tabs.jsx` and
     `useCustomHooks.jsx`)
   - Remove commented-out code blocks in `Phonebook.jsx`
5. **Verify:** `npm run lint:js` and `npm run build` pass; dev server boots;
   manual click-through on each route.

### Out of scope

- Migrating to TypeScript (PropTypes stay — kept as rudiment example)
- Unifying styling systems (Tailwind + styled-components + CSS Modules mix stays
  — kept as rudiment example)
- Adding tests (none exist; outside this effort)
- Rewriting Tabs internals or Mermaid loader
- Deleting the polygon repo itself (user does that manually after this work
  merges)

## Target Layout

```text
src/
├── index.js                  createRoot + ThemeProvider + BrowserRouter
├── index.css                 global tokens + Tailwind directives
├── App/
│   ├── App.jsx               Header + <Routes> (functional, slim)
│   └── App.module.css
├── Header/
│   ├── Header.jsx            Nav links (NavLink from react-router-dom)
│   └── Header.styled.jsx
├── shared/
│   ├── hooks/
│   │   ├── useToggle.js
│   │   ├── useLocalStorage.js
│   │   ├── usePrevious.js
│   │   ├── useDebounce.js
│   │   └── useMediaQuery.js  single source — consumed by Tabs + demos
│   ├── components/
│   │   ├── Modal/            (imported from polygon)
│   │   │   ├── Modal.jsx
│   │   │   └── Modal.styled.jsx
│   │   └── ErrorBoundary/
│   │       └── ErrorBoundary.jsx   (moved from utils/)
│   └── utils/
│       ├── GlobalStyle.js
│       ├── MermaidChart.jsx
│       └── ScrollOnLoad.js
├── Hooks/
│   ├── use*.jsx              12 hook demos (unchanged content)
│   ├── registry.js           HOOKS array (id, title, desc, Component)
│   ├── Charts/*.mmd
│   └── Provider/
│       ├── hooksProvider.jsx (~50 lines after extraction)
│       └── Tabs.jsx          useMediaQuery imported from shared/hooks
├── Components/
│   ├── Phonebook/
│   │   ├── Phonebook.jsx            orchestrator, slim
│   │   ├── Phonebook.styled.jsx
│   │   ├── AddContactForm/
│   │   │   ├── AddContactForm.jsx
│   │   │   └── AddContactForm.styled.jsx
│   │   ├── ContactList/
│   │   │   ├── ContactList.jsx
│   │   │   └── ContactItem/
│   │   │       ├── ContactItem.jsx
│   │   │       └── ContactItem.styled.jsx
│   │   ├── Filter/
│   │   │   └── PhonebookFilter.jsx
│   │   └── PopUp/
│   │       ├── PopUp.jsx            (renamed from .js, styled-components)
│   │       └── PopUp.styled.jsx
│   ├── ImageFinder/
│   │   ├── ImageFinder.jsx          uses useImageSearch hook
│   │   ├── useImageSearch.js        extracted async + state logic
│   │   └── ...existing subfolders (Searchbar/, Button/, Loader/, ImageGallery/)
│   │   (local Modal removed in favor of shared/components/Modal)
│   └── Feedback/                    unchanged (already well-structured)
├── Examples/
│   ├── Lifecycle/
│   │   ├── Clock.jsx                (from polygon)
│   │   └── index.jsx                page combining Clock + Modal demo
│   ├── AsyncStateMachine/
│   │   ├── PokemonForm.jsx
│   │   ├── PokemonInfo.jsx
│   │   ├── PokemonDataView.jsx
│   │   ├── PendingView.jsx
│   │   ├── ErrorView.jsx
│   │   ├── pokemon-api.js
│   │   └── index.jsx
│   ├── Forms/
│   │   ├── FormikDemo.jsx           Formik + Yup validation
│   │   └── index.jsx
│   └── Props/                       relocated from src/props/
│       ├── Primitive.jsx
│       ├── Object.jsx
│       ├── Array.jsx
│       ├── Function.jsx
│       └── index.jsx
└── API/
    └── images-api.js
```

## Routing

Library: `react-router-dom@6.14` (already in `package.json`).

| Path            | Component       | Note                                     |
| --------------- | --------------- | ---------------------------------------- |
| `/`             | `HooksProvider` | home                                     |
| `/examples`     | `ExamplesPage`  | sub-tabs for Lifecycle/Async/Forms/Props |
| `/phonebook`    | `Phonebook`     |                                          |
| `/image-finder` | `ImageFinder`   | wrapped in `ErrorBoundary`               |
| `/feedback`     | `Feedback`      |                                          |

`Header` uses `NavLink` with `active` styling. On narrow screens collapse to
burger (future, not this cut).

## Dependency Cleanup

Audit then uninstall:

- `@craco/craco` — no `craco.config.js`, scripts call `react-scripts` directly
- `@reduxjs/toolkit` — no store, no slices, no providers in tree
- `react-helmet` — no `<Helmet>` tags anywhere
- `react-hot-toast` — only `react-toastify` is wired (verify via grep)

Also add Formik + Yup as **new deps** (they are not in current React repo but
needed for the Formik Examples page):

- `formik@^2.4`
- `yup@^1.2`

## Risks

- **Formik + Yup are new deps** — adds bundle weight but confined to one example
  page. Approved under "educational value" charter.
- **Routing introduces URL state** — `gh-pages` deployment at
  `https://ChewBaccaYeti.github.io/React/` needs
  `basename={process.env.PUBLIC_URL}` on `BrowserRouter` or `HashRouter`
  fallback to avoid 404 on refresh. Spec commits to `basename` approach.
- **`src/props/` relocation** can break imports in `App.jsx`. Grep + update at
  move time.
- **Modal from polygon is a class component** — matches repo convention
  (class/function mix is intentional). Keep as class.
- **Mock API in `useEffect.jsx`** — unchanged; still guarded with
  `Array.isArray` per existing `CLAUDE.md` note.

## Acceptance

- [ ] All polygon artifacts live under `src/Examples/` or
      `src/shared/components/`
- [ ] `useCustomHooks.jsx` deleted; each custom hook has its own file in
      `src/shared/hooks/`
- [ ] `useMediaQuery` imported from a single source
- [ ] `Phonebook.jsx` under 80 lines; children in subfolders
- [ ] `hooksProvider.jsx` under 80 lines; `HOOKS` array in `registry.js`
- [ ] `App.jsx` is functional, under 50 lines, delegates to router
- [ ] Header shows nav links; `/` loads hooks home; each route reachable
- [ ] `npm run lint:js` clean
- [ ] `npm run build` succeeds, no console errors on dev server
- [ ] No references to removed deps in source
- [ ] Polygon repo contents fully extracted (user confirms, then deletes
      directory manually)

## Execution Order

1. Extract polygon artifacts (file copies into `src/Examples/` and
   `src/shared/components/Modal/`)
2. Create `src/shared/hooks/` and split `useCustomHooks.jsx`; deduplicate
   `useMediaQuery`
3. Extract `HOOKS` registry from `hooksProvider.jsx`
4. Split `Phonebook.jsx` into subfolders
5. Extract `useImageSearch` from `ImageFinder.jsx`
6. Add `Header` + routing in `App.jsx`
7. Prune dead deps; add `formik` + `yup`
8. Verify (lint + build + manual click-through)
