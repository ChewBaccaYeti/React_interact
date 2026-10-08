# React Learning Repo

Personal React sandbox / reference database. Demonstrates every common hook,
class vs function components, three coexisting styling systems, Context-driven
tabbed UI, live Mermaid diagrams, async state-machine fetching, Formik forms,
and class-lifecycle patterns. **Not a production app** — readability and
didactic value beat optimization.

Live demo: <https://ChewBaccaYeti.github.io/React/>

---

## Pipelines

[![Deploy](https://github.com/ChewBaccaYeti/React/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/ChewBaccaYeti/React/actions/workflows/deploy.yml)
[![CI](https://github.com/ChewBaccaYeti/React/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ChewBaccaYeti/React/actions/workflows/ci.yml)
[![CODEOWNERS](https://github.com/ChewBaccaYeti/React/actions/workflows/codeowners.yml/badge.svg?branch=main)](https://github.com/ChewBaccaYeti/React/actions/workflows/codeowners.yml)

| Workflow   | File                               | Trigger                                    | Purpose                                   |
| ---------- | ---------------------------------- | ------------------------------------------ | ----------------------------------------- |
| Deploy     | `.github/workflows/deploy.yml`     | push to `main` / manual                    | `npm ci` → lint → build → push `gh-pages` |
| CI         | `.github/workflows/ci.yml`         | PRs + push to `main`                       | `npm ci` → lint → build (no deploy)       |
| CODEOWNERS | `.github/workflows/codeowners.yml` | PRs touching `.github/CODEOWNERS` / manual | validates syntax, dup patterns, files     |

## Stack

![Node](https://img.shields.io/badge/node-20.x-brightgreen)
![React](https://img.shields.io/badge/react-18.2-61dafb?logo=react&logoColor=white)
![CRA](https://img.shields.io/badge/react--scripts-5.0.1-09d3ac)
![Router](https://img.shields.io/badge/react--router--dom-6.14-ca4245?logo=reactrouter&logoColor=white)
![styled-components](https://img.shields.io/badge/styled--components-6-db7093?logo=styledcomponents&logoColor=white)
![Tailwind](https://img.shields.io/badge/tailwindcss-3.4-38bdf8?logo=tailwindcss&logoColor=white)
![Formik](https://img.shields.io/badge/formik-2.4-0b7fab)
![Yup](https://img.shields.io/badge/yup-1.7-blueviolet)
![Mermaid](https://img.shields.io/badge/mermaid-11-ff3670)
![Motion](https://img.shields.io/badge/motion-12-black)
![Axios](https://img.shields.io/badge/axios-1.4-5a29e4?logo=axios&logoColor=white)
![ESLint](https://img.shields.io/badge/eslint-8-4b32c3?logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/prettier-3-f7b93e?logo=prettier&logoColor=black)
![Husky](https://img.shields.io/badge/husky-8-2b303b)

## Quick Start

```bash
# clone
git clone https://github.com/ChewBaccaYeti/React.git
cd React

# install (requires Node 20.x)
npm ci

# dev server (http://localhost:3000)
npm start

# production build (fails on warnings when CI=true)
CI=true npm run build

# lint
npm run lint:js
```

### Environment

- `.env` holds only `SKIP_PREFLIGHT_CHECK` and `SASS_PATH` — no secrets.
- Pixabay API key: optional, set `REACT_APP_PIXABAY_KEY=<key>` in `.env.local`
  (CRA inlines `REACT_APP_*` into the client bundle at build time; real secrets
  need a server-side proxy).

### Deploy

Push to `main` → `Deploy` workflow builds and publishes `build/` to the
`gh-pages` branch. The site is served under `/React/` subpath; `BrowserRouter`
uses `basename={process.env.PUBLIC_URL}` so routing works both locally and on
Pages.

## Routes

| Path            | Element         | Notes                             |
| --------------- | --------------- | --------------------------------- |
| `/`             | `HooksProvider` | home — 15 hook demos              |
| `/examples`     | `ExamplesPage`  | Lifecycle / Async / Forms / Props |
| `/phonebook`    | `Phonebook`     | class CRUD + localStorage         |
| `/image-finder` | `ImageFinder`   | Pixabay search + Modal + Boundary |
| `/feedback`     | `Feedback`      | class state-lift demo             |

## Layout (short)

```text
src/
  App/            # Routes
  Header/         # top nav
  Hooks/          # 15 hook demos + registry.js + Provider (Tabs)
  Examples/       # Lifecycle / AsyncStateMachine / Forms / Props
  Components/     # Feedback / Phonebook / ImageFinder (feature widgets)
  shared/         # hooks (5) + components (Modal, ErrorBoundary)
  utils/          # MermaidChart, GlobalStyle, ScrollOnLoad
  API/            # axios Pixabay client
```

Full details, conventions, intentional styling mix, hook-demo pattern:
[`CLAUDE.md`](./CLAUDE.md).

## CODEOWNERS

Review ownership defined in [`.github/CODEOWNERS`](./.github/CODEOWNERS).
Validated on PR by the `CODEOWNERS` workflow (`mszostok/codeowners-validator`):
syntax, duplicate patterns, referenced files must exist.

## STRUCTURE

``` -
.
├── CLAUDE.md
├── docs
│   └── superpowers
│       └── specs
│           └── 2026-10-08-merge-polygon-reorganize.md
├── jsconfig.json
├── package-lock.json
├── package.json
├── public
│   ├── 404.html
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── README.md
├── src
│   ├── API
│   │   └── images-api.js
│   ├── App
│   │   └── App.jsx
│   ├── Components
│   │   ├── Feedback
│   │   │   ├── Buttons
│   │   │   │   ├── Buttons.jsx
│   │   │   │   ├── Buttons.styled.jsx
│   │   │   │   └── index.js
│   │   │   ├── Feedback.jsx
│   │   │   ├── Feedback.styled.jsx
│   │   │   ├── Notifications
│   │   │   │   ├── index.js
│   │   │   │   └── Notifications.jsx
│   │   │   └── Statistics
│   │   │       ├── index.js
│   │   │       ├── Statistics.jsx
│   │   │       └── Statistics.styled.jsx
│   │   ├── ImageFinder
│   │   │   ├── Button
│   │   │   │   ├── Button.jsx
│   │   │   │   └── Button.styled.jsx
│   │   │   ├── ImageFinder.jsx
│   │   │   ├── ImageFinder.styled.jsx
│   │   │   ├── ImageGallery
│   │   │   │   ├── ImageGallery.jsx
│   │   │   │   ├── ImageGallery.styled.jsx
│   │   │   │   └── ImageGalleryItem
│   │   │   │       ├── ImageGalleryItem.jsx
│   │   │   │       └── ImageGalleryItem.styled.jsx
│   │   │   ├── Loader
│   │   │   │   └── Loader.jsx
│   │   │   ├── Searchbar
│   │   │   │   ├── Searchbar.jsx
│   │   │   │   └── Searchbar.styled.jsx
│   │   │   └── useImageSearch.js
│   │   └── Phonebook
│   │       ├── AddContactForm
│   │       │   └── AddContactForm.jsx
│   │       ├── ContactList
│   │       │   ├── ContactItem
│   │       │   │   └── ContactItem.jsx
│   │       │   └── ContactList.jsx
│   │       ├── Filter
│   │       │   └── PhonebookFilter.jsx
│   │       ├── Phonebook.jsx
│   │       ├── Phonebook.styled.jsx
│   │       └── PopUp
│   │           ├── PopUp.jsx
│   │           └── PopUp.module.css
│   ├── Container
│   │   └── Container.styled.jsx
│   ├── Examples
│   │   ├── AsyncStateMachine
│   │   │   ├── ErrorView.jsx
│   │   │   ├── index.jsx
│   │   │   ├── PendingView.jsx
│   │   │   ├── pokemon-api.js
│   │   │   ├── PokemonDataView.jsx
│   │   │   ├── PokemonForm.jsx
│   │   │   └── PokemonInfo.jsx
│   │   ├── ExamplesPage.jsx
│   │   ├── Forms
│   │   │   ├── FormikDemo.jsx
│   │   │   └── index.jsx
│   │   ├── Lifecycle
│   │   │   ├── Clock.jsx
│   │   │   └── index.jsx
│   │   └── Props
│   │       ├── Array.jsx
│   │       ├── Function.jsx
│   │       ├── index.jsx
│   │       ├── Object.jsx
│   │       └── Primitive.jsx
│   ├── Header
│   │   ├── Header.jsx
│   │   └── Header.styled.jsx
│   ├── Hooks
│   │   ├── Charts
│   │   │   ├── useCallback.mmd
│   │   │   ├── useContext.mmd
│   │   │   ├── useCustomHooks.mmd
│   │   │   ├── useDebugValue.mmd
│   │   │   ├── useDeferredValue.mmd
│   │   │   ├── useEffect.mmd
│   │   │   ├── useId.mmd
│   │   │   ├── useImperativeHandle.mmd
│   │   │   ├── useLayoutEffect.mmd
│   │   │   ├── useMemo.mmd
│   │   │   ├── useReducer.mmd
│   │   │   ├── useRef.mmd
│   │   │   ├── useState.mmd
│   │   │   ├── useSyncExternalStore.mmd
│   │   │   └── useTransition.mmd
│   │   ├── Provider
│   │   │   ├── hooksProvider.jsx
│   │   │   └── Tabs.jsx
│   │   ├── registry.js
│   │   ├── useCallback.jsx
│   │   ├── useContext.jsx
│   │   ├── useCustomHooks.jsx
│   │   ├── useDebugValue.jsx
│   │   ├── useDeferredValue.jsx
│   │   ├── useEffect.jsx
│   │   ├── useId.jsx
│   │   ├── useImperativeHandle.jsx
│   │   ├── useLayoutEffect.jsx
│   │   ├── useMemo.jsx
│   │   ├── useReducer.jsx
│   │   ├── useRef.jsx
│   │   ├── useState.jsx
│   │   ├── useSyncExternalStore.jsx
│   │   └── useTransition.jsx
│   ├── index.css
│   ├── index.js
│   ├── shared
│   │   ├── components
│   │   │   ├── ErrorBoundary
│   │   │   │   └── ErrorBoundary.jsx
│   │   │   └── Modal
│   │   │       ├── Modal.jsx
│   │   │       └── Modal.styled.jsx
│   │   └── hooks
│   │       ├── useDebounce.js
│   │       ├── useLocalStorage.js
│   │       ├── useMediaQuery.js
│   │       ├── usePrevious.js
│   │       └── useToggle.js
│   └── utils
│       ├── GlobalStyle.js
│       ├── MermaidChart.jsx
│       └── ScrollOnLoad.js
├── tailwind.config.js
└── tree.txt

41 directories, 113 files
```
