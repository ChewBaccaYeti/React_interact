# React Learning Repo — CLAUDE.md

## Project Purpose

Personal React sandbox / practice field / reference database. Demonstrates every
common React hook, props patterns, class-vs-function components, styled
components, a Context-driven tabbed UI, live Mermaid diagrams, async
state-machine fetching, Formik forms, and class-lifecycle patterns. **Not a
production app** — readability and didactic value beat optimization.

Deployed to GitHub Pages: <https://ChewBaccaYeti.github.io/React/>

Status checked 2026-12-13: root app is at 97 commits and package version
`0.1.0`. Pre-commit assigns a version for the upcoming commit and refreshes the
generated project tree. The separate `my-react-app/` directory is a Vite 8,
React 19, TypeScript experiment; root scripts do not manage its package.

Merged in 2026-10-08 with the sibling learning repo `react-polygon-trainings`
(now safe to delete). Design spec of the merge/reorg lives in
`docs/superpowers/specs/2026-10-08-merge-polygon-reorganize.md`.

## Stack

- **React 18** (`react@18.2`, `react-dom@18.1`) on Create React App
  (`react-scripts@5.0.1`) — plain CRA, no craco.
- **react-router-dom v6** — `BrowserRouter` in `src/index.js` with
  `basename={process.env.PUBLIC_URL}` for the gh-pages `/React/` subpath;
  `<Routes>` live in `src/App/App.jsx`.
- **styled-components v6** — co-located `*.styled.jsx`, plus `GlobalStyle` and a
  `ThemeProvider` in `src/index.js`.
- **Tailwind v3** (devDep) + raw CSS variables in `src/index.css` — used by the
  Hooks Tabs UI (`dark:` classes) and the design tokens (`--bg-*`, `--accent`).
- **motion** (`motion/react`, ex-Framer Motion) — tab animations in `Tabs.jsx`.
- **mermaid v11** — lazy-loaded flowcharts, one per hook demo.
- **axios** — Pixabay image fetch (`src/API/images-api.js`).
- **formik v2 + yup v1** — form demo in `src/Examples/Forms/FormikDemo.jsx`.
- **react-toastify**, **react-loader-spinner**, **react-icons** — fully wired.
- **prop-types** (devDep) — runtime prop validation throughout.
- **Husky 8** — `.husky/pre-commit` runs ESLint, syncs the next commit version,
  regenerates the README/tree, then stages only those generated metadata files.
  `.lintstagedrc` was removed because `lint-staged` is not installed or used.

Deps **removed** 2026-10-08 as dead weight: `@craco/craco`, `@reduxjs/toolkit`,
`react-helmet`, `react-hot-toast`, `react-error-boundary`, `@emotion/react`,
`@types/uuid`, `react-text-mask`. Do not re-add without a concrete use.

## Path Aliases (jsconfig.json)

`jsconfig.json` sets `baseUrl: "src"`. CRA resolves bare imports from `src/`. No
craco/webpack alias config involved.

```text
Hooks/useEffect         →  src/Hooks/useEffect.jsx
Components/...          →  src/Components/...
Examples/...            →  src/Examples/...
shared/hooks/...        →  src/shared/hooks/...
shared/components/...   →  src/shared/components/...
utils/...               →  src/utils/...
API/...                 →  src/API/...
Container/...           →  src/Container/...
```

Note: some files mix aliases with relative imports (`../useState` inside
`src/Hooks/Provider/`). Both work; prefer aliases for cross-feature imports.

## Layout

```text
src/
  index.js                 createRoot + BrowserRouter + ThemeProvider
  index.css                Tailwind directives + :root design tokens + resets + .icon-spin
  App/App.jsx              functional; Header + <Routes> only (~45 lines)
  Header/                  nav bar
    Header.jsx             NavLink list (Hooks / Examples / Phonebook / ImageFinder / Feedback)
    Header.styled.jsx
  API/images-api.js        axios Pixabay client (fetchImages)
  Container/Container.styled.jsx   shared <section> wrapper (CSS-var themed)
  utils/
    GlobalStyle.js         createGlobalStyle (styled-components reset/theme)
    MermaidChart.jsx       lazy mermaid loader + render-to-SVG (singleton init)
    ScrollOnLoad.js        smooth scroll-to-bottom helper
  shared/
    hooks/                 one file per custom hook (consumed by demos + Tabs)
      useToggle.js
      useLocalStorage.js
      usePrevious.js
      useDebounce.js
      useMediaQuery.js     single source — Tabs.jsx imports from here
    components/
      Modal/               portal-based reusable modal (createPortal + Escape + backdrop)
      ErrorBoundary/       class boundary (getDerivedStateFromError + reload btn)
  Hooks/
    use<Name>.jsx          one demo file per hook (15 total)
    Charts/*.mmd           Mermaid source per hook (mirrors inline `chart` const)
    Playground/            separate interactive useState mini-task route
    registry.js            HOOKS[] registry (id, title, desc, Component)
    Provider/
      hooksProvider.jsx    renders tabbed layout from registry (~90 lines, no inline data)
      Tabs.jsx             Context-based Tabs primitives + motion animations
  Components/              feature-level widgets (one per route)
    Feedback/              class state lift: Buttons → Statistics / Notifications
    Phonebook/             class CRUD + localStorage; split into subfolders
      Phonebook.jsx          orchestrator (state + handlers only)
      Phonebook.styled.jsx
      AddContactForm/        controlled form, dumb child
      ContactList/
        ContactList.jsx      maps contacts → ContactItem
        ContactItem/         single row + remove button
      Filter/                PhonebookFilter.jsx
      PopUp/
        PopUp.jsx            CSS Modules — intentional styling-mix example
        PopUp.module.css
    ImageFinder/           functional + custom hook (useImageSearch)
      ImageFinder.jsx        slim: hook + shared Modal + ErrorBoundary
      useImageSearch.js      async fetch + pagination + loading/error state
      Searchbar/ Button/ Loader/ ImageGallery/   presentational subcomponents
  Examples/                /examples route — one page per didactic topic
    ExamplesPage.jsx       composes all example sections in <Container>s
    Lifecycle/             Clock + Modal mount/unmount showcase (class, polygon origin)
    AsyncStateMachine/     PokemonForm + PokemonInfo state machine (idle/pending/resolved/rejected)
    Forms/                 FormikDemo.jsx (Formik + Yup)
    Props/                 props-by-type demos: Primitive, Object, Array, Function
```

## Routing

| Path            | Element               | Notes                             |
| --------------- | --------------------- | --------------------------------- |
| `/`             | `HooksProvider`       | home — the 15 hook demos          |
| `/hooks-playground` | `PlaygroundPage`   | interactive useState mini-task    |
| `/examples`     | `ExamplesPage`        | Lifecycle / Async / Forms / Props |
| `/phonebook`    | `Phonebook`           | wrapped in `<Container>`          |
| `/image-finder` | `ImageFinder`         | wraps itself in `ErrorBoundary`   |
| `/feedback`     | `Feedback`            | wrapped in `<Container>`          |
| `*`             | `<Navigate to="/" />` | catch-all redirect                |

`Header` uses `NavLink` — the `active` className is styled in
`Header.styled.jsx`.

## File Conventions

- Hooks demos: `src/Hooks/use<Name>.jsx`, default export named `Use<Name>`.
- Custom hooks (shared): `src/shared/hooks/use<Name>.js`, default export named
  `use<Name>`.
- Feature components: `src/Components/<Name>/<Name>.jsx`; subcomponents live
  inside the parent's folder as their own subfolders (e.g.
  `Phonebook/ContactList/ContactItem/`).
- Shared/reusable components: `src/shared/components/<Name>/<Name>.jsx`.
- Example pages: `src/Examples/<Topic>/index.jsx` (default-exports the page).
- Styled: `<Name>.styled.jsx` co-located. Some files `export const X` only, some
  also `export default X` — inconsistency intentional (reference).

## Hook Demo Pattern

Each `src/Hooks/use*.jsx`:

1. Imports `MermaidChart` and defines a `chart` template-literal flowchart.
2. One to four sub-components demonstrating the hook in real use.
3. A single default-export component combining them.
4. Russian/Ukrainian comments explaining the _why_.
5. A bottom block comment explaining the hook concept.

The 15 hooks (registry order in `src/Hooks/registry.js`): useState, useEffect,
useCallback, useMemo, useRef, useReducer, useContext, useLayoutEffect,
useImperativeHandle, useId, useDeferredValue, useTransition, useDebugValue,
useSyncExternalStore, Custom Hooks.

To add a hook demo: create `src/Hooks/use<Name>.jsx` following the pattern, add
the import + entry to `src/Hooks/registry.js`. Optionally add
`Hooks/Charts/<name>.mmd`.

## Styling Mix (intentional)

The repo keeps three styling systems coexisting so each pattern has a worked
example:

- **styled-components** — primary; every feature + shared component.
- **Tailwind** — only inside `Hooks/Provider/Tabs.jsx` (motion-driven tab UI).
- **CSS Modules** — only `Components/Phonebook/PopUp/PopUp.module.css`.

Do not unify these without an explicit request — the mix is a didactic rudiment,
not an oversight.

## Component Pattern Mix (intentional)

Class and function components coexist by design:

- **Class examples**: Feedback (+ Buttons / Statistics / Notifications),
  Phonebook, Clock, Modal (shared), PokemonForm, PokemonInfo, ErrorBoundary.
- **Function + hooks examples**: ImageFinder (via `useImageSearch`),
  AsyncStateMachine wrapper, FormikDemo, every `/Hooks/use*.jsx` demo,
  `shared/hooks/*` custom hooks.

## Mermaid

`utils/MermaidChart.jsx` lazy-imports `mermaid`, initializes a singleton once
(`startOnLoad:false`, dark theme), renders `chart` prop to SVG into a ref, and
guards against unmount races with a `cancelled` flag. IDs auto-increment
(`mmd${++uid}`) to avoid collisions when many charts mount together.

## APIs

- **Pixabay** (`API/images-api.js`): `https://pixabay.com/api`. API key read
  from `process.env.REACT_APP_PIXABAY_KEY` with a public-tier fallback. CRA
  inlines `REACT_APP_*` into the client bundle at build time — real secrets need
  a server-side proxy, not a `.env` entry.
- **PokéAPI** (`Examples/AsyncStateMachine/pokemon-api.js`):
  `https://pokeapi.co/api/v2/pokemon/<name>` — public, no key.
- **Mock API** (`Hooks/useEffect.jsx`): `…mockapi.io/random` — may expire.
  Always guard responses with `Array.isArray` before `.map`.

## Env / Build

- `.env` is tracked; `.gitignore` also has a matching ignore rule, which does
  not untrack an already tracked file. It currently contains configuration
  names, not secrets. Never add secrets. CRA embeds `REACT_APP_*` values in the
  browser bundle.
- `BrowserRouter` uses `basename={process.env.PUBLIC_URL}` so the gh-pages
  deploy under `/React/` resolves routes correctly. Dev server sees empty
  `PUBLIC_URL` and serves from `/`.
- CI and deploy workflows use Node 20, `npm ci`, `npm run lint:js`, and
  `npm run build`. Deploy publishes `build/` to `gh-pages` on `main`.

## Scripts

- `npm start` — dev server
- `npm run build` — production build (set `CI=true` locally to fail on warnings)
- `npm test` — react-scripts test (no tests authored yet)
- `npm run lint:js` — eslint over `src/**/*.{js,jsx}`
- `npm run version:sync -- --dry-run` — preview next version without writing
- `npm run version:sync` — set root package and lockfile versions for next commit
- `npm run readme:structure` — regenerate README structure and `tree.txt` from
  Git's tracked/indexed file list; stage new files first to include them

Version rule: for upcoming commit number `n`, use
`major=floor(n/100)`, `minor=floor(n/10)%10`, `patch=n%10`. The hook updates
`package.json` and root lockfile metadata, then stages them with README/tree.
At 97 commits, next version is `0.9.8`. `my-react-app/` keeps its own version.

## Branches

`main` is the integrated baseline. Feature/homework history lives in
`origin/1st-react-home-work` and `origin/2nd-react-home-work`. Dependabot
branches exist for several advisories — review before merging.

## Conventions & Gotchas

- Mixed class and function components by design (the repo demonstrates both).
- Mixed styling systems by design (see "Styling Mix" above).
- Comments are intentionally in Russian/Ukrainian — keep that voice when editing
  existing files; English is fine for new top-level docs.
- `key={index}` is used in list demos — acceptable for static teaching lists,
  but call it out if a list becomes reorderable.
- Styled components compute random hex colors on hover via
  `Math.floor(Math.random() * 0xffffff).toString(16)` — intentional playful
  effect, not a bug.
- Shared `Modal` auto-creates `#modal-root` if missing, so `public/index.html`
  does not need to declare it.
- `src/Hooks/Provider/hooksProvider.jsx` must stay a pure consumer of
  `registry.js`; new hook demos only touch `registry.js`.

## Caveman Mode

Session uses caveman mode (full) by default, set by a SessionStart hook.
Prose/code/commits stay normal; only chat replies compress.
