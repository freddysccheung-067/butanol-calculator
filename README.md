# ⚗️ Periodic Table

> An over-engineered interactive periodic table. All 118 elements. No install required to run.

[![Deploy](https://github.com/freddysccheung-067/butanol-calculator/actions/workflows/deploy.yml/badge.svg)](https://github.com/freddysccheung-067/butanol-calculator/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Live demo →** https://freddysccheung-067.github.io/butanol-calculator/

---

## ⚡ Run in 30 seconds

**Requires [Node.js 18+](https://nodejs.org/)**

```bash
git clone https://github.com/freddysccheung-067/butanol-calculator.git
cd butanol-calculator
npm start
```

`npm start` installs, builds, and serves at **http://localhost:4173** automatically.

For live hot-reload instead:

```bash
npm install && npm run dev
```

---

## ✨ What's inside

| Feature | Details |
|---|---|
| **118-element grid** | Full table with lanthanide/actinide rows, responsive layout |
| **Phase simulator** | Temperature slider (K / °C / °F) — every tile shows solid/liquid/gas live |
| **8 heatmap modes** | Electronegativity, atomic radius, ionization energy, density, melting/boiling points, atomic mass, discovery year |
| **Trend chart** | Scatter any property vs Z, colour-coded by category |
| **Element inspector** | 10-tab dossier: Bohr SVG, orbital box diagram, 3D WebGL orbital viewer, ionization ladder, Pourbaix/redox diagrams, nuclide chart, and history/toxicity/supply data |
| **Full dossiers** | Hand-curated data for all 118 elements: discovery, abundance, ore, production method, IARC group, commodity price history, compounds, anomalies, cultural significance |
| **Molar mass calculator** | Parses parentheses and hydrates (`CuSO₄·5H₂O`). Double-click any tile to append its symbol |
| **Comparison drawer** | Pin up to 3 elements; side-by-side table with 14 properties |
| **Property correlations** | Interactive heatmap across 10 properties |
| **Explore panel** | Discovery timeline · records & superlatives · commodity supply chains · field guide to element hunting |
| **Command palette** | `⌘K` — jump to any element, toggle heatmaps, set temperature presets |
| **URL state sync** | Bookmark any view: element, heatmap mode, temperature, and panel are in the URL |
| **Dark/light theme** | Full dual-theme design; respects system preference; toggle in header |

---

## ⌨️ Shortcuts

| Key | Action |
|---|---|
| `⌘K` / `Ctrl+K` / `/` | Command palette |
| `Esc` | Close drawer / deselect |
| `Enter` / `Space` on tile | Select element |
| `P` on focused tile | Pin for comparison |
| Double-click tile | Append symbol to molar mass calculator |
| Right-click tile | Pin / unpin |
| `⌘⇧T` | Discovery timeline |
| `⌘⇧R` | Superlatives & records |
| `⌘⇧O` | Commodities & supply |
| `⌘⇧H` | Element hunting guide |

---

## 📦 Deploy your own

```bash
npm run build      # outputs fully static site to dist/
```

Drop `dist/` on GitHub Pages, Netlify, Vercel, or any static host.

**GitHub Pages auto-deploy**: `.github/workflows/deploy.yml` is included. Enable it once under **Settings → Pages → Source: GitHub Actions** and every push to `main` deploys automatically.

---

## 🛠 Stack

| | |
|---|---|
| React 19 + TypeScript 7 | UI framework |
| Vite 8 | Build — initial entry **~40 KB gzipped** |
| Tailwind CSS v4 | Styling via `@tailwindcss/vite` |
| Framer Motion 15 | Animations and drawer transitions |
| Three.js | WebGL 3D orbital viewer *(lazy-loaded, ~137 KB gz)* |
| Recharts 3 | Charts *(lazy-loaded, ~129 KB gz)* |
| Lucide React | Icons |
| `periodic-table` npm | Base dataset |

Three.js and Recharts are **code-split** — they only download when you open the panel that uses them, keeping the initial page fast.

---

## 🤔 Why "butanol-calculator"?

The repo name is a chemistry in-joke. Butanol (`C₄H₉OH`, ~74 g/mol) is an *alcohol* — not butane (`C₄H₁₀`, ~58 g/mol), a plain alkane. Open the molar mass calculator and try both. The footer hint gives it away: `C₄H₉OH ≠ C₄H₁₀`.

---

MIT © 2026
