# Horse Racing

A browser-based **horse racing simulator** built with **Vue 3** and **Vuex**. Generate a multi-round program, run races one heat at a time, watch animated lanes, and see live and final results in a single program/results panel.

---

## Features

- **Stable of 20 horses** — generated names, distinct colors, and a **condition** score (1–100) that influences race speed
- **6-round championship** — each round picks **10 random** horses; distances from **1200 m** up to **2200 m**
- **Animated track** — per-lane progress, finish line, and position badges when a round completes
- **Program & results** — same-row layout for schedule vs outcome; live order while racing; top three marked with medal icons next to names
- **Theme & language** — dark/light (saved in `localStorage`), English/Turkish strings, header toolbar with live race indicator

---

## Tech stack

| Layer | Choice |
|-------|--------|
| UI | Vue **3** (Composition API, `<script setup>`) |
| State | **Vuex 4** (namespaced `horses` + `race` modules) |
| Routing | **Vue Router 4** (single route) |
| Build | **Vite 6** |
| Styles | **SCSS** — design tokens, mixins, CSS variables for theming |
| Unit tests | **Vitest** |
| E2E tests | **Playwright** |

Translations: **`src/i18n/copy.js`** and **`useAppCopy`** (no `vue-i18n`).

---

## Requirements

- **Node.js** 18+ (20 LTS recommended)
- **npm** 9+

---

## Getting started

```bash
git clone https://github.com/enesyakupoglu/vue-horse-racing.git
cd vue-horse-racing
npm install
npm run dev
```

Then open **http://localhost:5173**.

### npm scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (HMR) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run unit tests once (Vitest) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run test:e2e` | Playwright E2E suite |
| `npm run test:e2e:ui` | Playwright with UI |

**E2E setup (first run only):**

```bash
npx playwright install chromium
npm run test:e2e
```

Playwright starts the app on **port 5199** by default so it does not conflict with `npm run dev` on **5173**. Override the port: `E2E_PORT=5200 npm run test:e2e` (PowerShell: `$env:E2E_PORT='5200'; npm run test:e2e`). For stricter CI behaviour, set `CI=1` (see `playwright.config.js`).

---

## How it works

1. Horses load automatically into the **Horses** column (cards + form scale legend).
2. **Generate program** builds the full six-round draw.
3. **Start race** runs heats sequentially; the track and results update as horses finish.
4. **Reset** clears the schedule and stops timers when you want a fresh run.

Race logic is driven from the **Vuex `race` module** (`setInterval` ticks, position updates, result recording). Pure helpers live under **`src/utils/`** (e.g. `raceEngine.js` for schedule generation and per-tick speed).

---

## Project layout

```
vue-horse-racing/
├── e2e/                    # Playwright specs
├── playwright.config.js
├── vite.config.js          # Vue plugin, @ alias, SCSS injection, Vitest
├── src/
│   ├── assets/styles/      # SCSS: theme, variables, mixins, reset, main
│   ├── components/
│   │   ├── controls/       # Race flow buttons
│   │   ├── horse/          # List + cards
│   │   ├── race/           # Track, lanes, program/results panel
│   │   └── ui/             # Buttons, bars, legend, app toolbar
│   ├── composables/        # Theme/locale + copy helper
│   ├── constants/          # Game config (counts, distances, timings)
│   ├── i18n/               # EN/TR string tables
│   ├── router/
│   ├── store/modules/      # horses + race (+ tests)
│   ├── utils/              # Pure domain helpers (+ tests)
│   ├── views/              # Main dashboard
│   ├── bootstrap-ui.js     # Early theme init (reduces flash)
│   ├── main.js
│   └── App.vue
└── README.md
```

---

## Architecture notes

- Store-connected containers vs presentational child components.
- **Constants** in `constants/index.js` avoid scattered magic numbers.
- **Theming**: `html[data-theme="dark|light"]` drives `--color-*` tokens in `_theme.scss`; components consume `var(--color-…)` (and `color-mix` where transparency is needed).
- Labels, `aria-live`, and `prefers-reduced-motion` on non-essential motion.

---

## Testing

| Suite | What it covers |
|-------|----------------|
| **Unit** | Race schedule shape & tick speed, condition tier colours, horse factory, race store actions, small UI bootstrap helpers |
| **E2E** | Happy path (load → generate → start → racing UI) + theme toggle updates `data-theme` on `<html>` |

---

## Dependencies (at a glance)

**Runtime:** `vue`, `vuex`, `vue-router`  
**Dev:** `vite`, `@vitejs/plugin-vue`, `sass`, `vitest`, `@playwright/test`

See `package.json` for exact version ranges.

---

## Roadmap ideas

- Persist race history or export results
- Extra locales or full `vue-i18n`
- CI workflow (install → test → build)
- PWA or deploy preset (e.g. static host for `dist/`)

---

## License

Add a `LICENSE` file if you publish this repo publicly (e.g. MIT). Until then, all rights reserved unless you state otherwise.

