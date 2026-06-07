# React Learning Repo — CLAUDE.md

## Project Purpose

Personal React sandbox / practice field / reference database. Demonstrates
every common React hook, props patterns, class-vs-function components, styled
components, a Context-driven tabbed UI, and live Mermaid diagrams. **Not a
production app** — readability and didactic value beat optimization.

Deployed to GitHub Pages: <https://ChewBaccaYeti.github.io/React/>

## Stack

- **React 18** (`react@18.2`, `react-dom@18.1`) on Create React App
  (`react-scripts@5.0.1`) — **plain CRA, not craco**. `@craco/craco` is
  installed but unused; `package.json` scripts call `react-scripts` directly.
- **styled-components v6** — co-located `*.styled.jsx`, plus `GlobalStyle` and a
  `ThemeProvider` in `src/index.js`.
- **Tailwind v3** (devDep) + raw CSS variables in `src/index.css` — used by the
  Hooks Tabs UI (`dark:` classes) and the design tokens (`--bg-*`, `--accent`).
- **motion** (`motion/react`, ex-Framer Motion) — tab animations in `Tabs.jsx`.
- **mermaid v11** — lazy-loaded flowcharts, one per hook demo.
- **axios** — Pixabay image fetch (`src/API/images-api.js`).
- **react-router-dom**, **react-toastify**, **react-hot-toast**,
  **react-loader-spinner**, **react-icons**, **react-helmet**,
  **@reduxjs/toolkit** — installed; most only partially wired in.
- **prop-types** (devDep) — runtime prop validation throughout.
- **Husky 8** + **Prettier 3** + **lint-staged** — pre-commit formatting.

## Path Aliases (jsconfig.json)

`jsconfig.json` sets `baseUrl: "src"`. CRA resolves bare imports from `src/`.
**No craco/webpack alias config involved.**

```
Hooks/useEffect      →  src/Hooks/useEffect.jsx
Components/...        →  src/Components/...
utils/...            →  src/utils/...
API/...              →  src/API/...
props/Array          →  src/props/Array.jsx
Container/...        →  src/Container/...
```

Note: some files mix aliases with relative imports (`../useState` inside
`src/Hooks/Provider/`). Both work; prefer aliases for cross-feature imports.

## Layout

```
src/
  index.js                 createRoot + styled ThemeProvider ({black,white,accent})
  index.css                Tailwind directives + :root design tokens + resets
  App/App.jsx              class component; renders EVERY feature in <Container>s
  API/images-api.js        axios Pixabay client (fetchImages)
  Container/Container.styled.jsx   shared <section> wrapper (CSS-var themed)
  utils/
    GlobalStyle.js         createGlobalStyle (styled-components reset/theme)
    MermaidChart.jsx       lazy mermaid loader + render-to-SVG (singleton init)
    ErrorBoundary.js       class boundary (getDerivedStateFromError + reload btn)
    ScrollOnLoad.js        smooth scroll-to-bottom helper
  props/                   props-by-type demos: Primitive, Object, Array, Function
  Hooks/
    use<Name>.jsx          one demo file per hook (12 total) — see below
    Charts/*.mmd           Mermaid source per hook (mirrors inline `chart` const)
    Provider/
      hooksProvider.jsx    HOOKS[] registry → tabbed layout
      Tabs.jsx             Context-based Tabs primitives + motion animations
  Components/
    Feedback/              class state lift: Buttons→Statistics/Notifications
    Phonebook/             class CRUD + localStorage + filter + duplicate PopUp
    ImageFinder/           class async fetch + gallery + modal + load-more
```

## File Conventions

- Hooks: `src/Hooks/use<Name>.jsx`, default export named `Use<Name>`.
- Components: `src/Components/<Name>/<Name>.jsx`, often with an `index.js`
  barrel re-exporting the default.
- Styled: `<Name>.styled.jsx` co-located. Note inconsistency — some files
  `export const X` only, some also `export default X`.
- App renders everything in `src/App/App.jsx` (class component).

## Hook Demo Pattern

Each `src/Hooks/use*.jsx`:

1. Imports `MermaidChart` and defines a `chart` template-literal flowchart.
2. One to four sub-components demonstrating the hook in real use.
3. A single default-export component combining them.
4. Russian/Ukrainian comments explaining the _why_.
5. A bottom block comment explaining the hook concept.

The 12 hooks (registry order in `hooksProvider.jsx`): useState, useEffect,
useCallback, useMemo, useRef, useReducer, useContext, useLayoutEffect,
useImperativeHandle, useId, useDeferredValue, useTransition.

To add a hook demo: create `src/Hooks/use<Name>.jsx` following the pattern,
then add an entry to the `HOOKS` array in `Hooks/Provider/hooksProvider.jsx`
(id, title, desc, Component). Optionally add `Hooks/Charts/<name>.mmd`.

## Mermaid

`utils/MermaidChart.jsx` lazy-imports `mermaid`, initializes a singleton once
(`startOnLoad:false`, dark theme), renders `chart` prop to SVG into a ref, and
guards against unmount races with a `cancelled` flag. IDs auto-increment
(`mmd${++uid}`) to avoid collisions when many charts mount together.

## APIs

- **Pixabay** (`API/images-api.js`): `https://pixabay.com/api`. API key is
  **hardcoded** — it is a low-sensitivity public-tier key, but per org policy
  credentials should move to an env var (`process.env.REACT_APP_PIXABAY_KEY`).
- **Mock API** (`Hooks/useEffect.jsx`): `…mockapi.io/random` — may expire.
  Always guard responses with `Array.isArray` before `.map`.

## Env / Build

- `.env` holds only `SKIP_PREFLIGHT_CHECK` and `SASS_PATH` (no secrets). It is
  **git-tracked** and bare `.env` is **not** in `.gitignore` (only `.env.*.local`
  variants are). Never put secrets in it without first ignoring it.
- CI: `.github/workflows/deploy.yml` runs `npm install → lint:js → build` and
  deploys `build/` to the `gh-pages` branch on push to `main`.

## Scripts

- `npm start` — dev server
- `npm run build` — production build
- `npm test` — react-scripts test (no tests authored yet)
- `npm run lint:js` — eslint over `src/**/*.{js,jsx}`

## Branches

`main` is the integrated baseline. Feature/homework history lives in
`origin/1st-react-home-work` and `origin/2nd-react-home-work`. Dependabot
branches exist for several advisories — review before merging.

## Conventions & Gotchas

- Mixed class and function components by design (the repo demonstrates both).
- Comments are intentionally in Russian/Ukrainian — keep that voice when
  editing existing files; English is fine for new top-level docs.
- `key={index}` is used in list demos — acceptable for static teaching lists,
  but call it out if a list becomes reorderable.
- Styled components compute random hex colors on hover via
  `Math.floor(Math.random() * 0xffffff).toString(16)` — intentional playful effect.

## Caveman Mode

Session uses caveman mode (full) by default, set by a SessionStart hook.
Prose/code/commits stay normal; only chat replies compress.
