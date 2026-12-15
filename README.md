# Periodic Table

Interactive periodic table for all 118 elements, built with React + TypeScript.

[![Deploy](https://github.com/freddysccheung-067/butanol-calculator/actions/workflows/deploy.yml/badge.svg)](https://github.com/freddysccheung-067/butanol-calculator/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Live:** https://freddysccheung-067.github.io/butanol-calculator/

---

## Getting started

Requires [Node.js 18+](https://nodejs.org/).

```bash
git clone https://github.com/freddysccheung-067/butanol-calculator.git
cd butanol-calculator
npm start
```

`npm start` installs dependencies, builds, and serves at **http://localhost:4173**.

For dev mode with hot reload:

```bash
npm install && npm run dev
```

---

## Features

| | |
|---|---|
| 118-element grid | Full table with lanthanide/actinide rows |
| Phase simulator | Temperature slider (K / °C / °F) — tiles update solid/liquid/gas in real time |
| Heatmap modes | 8 properties: electronegativity, atomic radius, ionization energy, density, melting point, boiling point, atomic mass, discovery year |
| Trend chart | Scatter any property vs Z, coloured by category |
| Element inspector | 10-tab dossier per element: Bohr shell, orbital box diagram with quantum numbers, 3D WebGL orbital viewer, ionization ladder, Pourbaix/redox diagrams, nuclide chart |
| Element dossiers | Discovery story, abundance, ore and extraction method, IARC group, commodity price history, notable compounds, anomalies, and cultural significance for all 118 elements |
| Molar mass calculator | Parses nested parentheses and hydrates (`CuSO₄·5H₂O`). Double-click any tile to append its symbol |
| Comparison drawer | Pin up to 3 elements, side-by-side across 14 properties |
| Property correlations | Correlation heatmap across 10 properties |
| Explore panel | Discovery timeline, records and superlatives, commodity supply chains, element hunting guide |
| Command palette | `⌘K` to jump to any element, toggle heatmaps, set temperature |
| URL state | Selected element, heatmap mode, temperature, and open panel are all in the URL |
| Dark/light theme | Respects system preference; toggle in the header |

---

## Keyboard shortcuts

| Key | Action |
|---|---|
| `⌘K` / `Ctrl+K` / `/` | Command palette |
| `Esc` | Close drawer / deselect |
| `Enter` / `Space` on tile | Select element |
| `P` on focused tile | Pin for comparison |
| Double-click tile | Append symbol to molar mass calculator |
| Right-click tile | Pin / unpin |
| `⌘⇧T` | Discovery timeline |
| `⌘⇧R` | Superlatives and records |
| `⌘⇧O` | Commodities and supply |
| `⌘⇧H` | Element hunting guide |

---

## Deploying

```bash
npm run build
```

Outputs a fully static site to `dist/`. Works on GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static host.

The included `.github/workflows/deploy.yml` auto-deploys to GitHub Pages on every push to `main`. Enable it under **Settings → Pages → Source: GitHub Actions**.

---

## Stack

| | |
|---|---|
| React 19 + TypeScript 7 | |
| Vite 8 | Initial entry ~40 KB gzipped |
| Tailwind CSS v4 | via `@tailwindcss/vite` |
| Framer Motion 15 | |
| Three.js | 3D orbital viewer, lazy-loaded (~137 KB gz) |
| Recharts 3 | Charts, lazy-loaded (~129 KB gz) |
| Lucide React | |
| `periodic-table` npm | Base element dataset |

Three.js and Recharts are code-split — they only load when you open a panel that uses them.

---

## Why "butanol-calculator"?

Butanol (`C₄H₉OH`, 74 g/mol) is an alcohol. Butane (`C₄H₁₀`, 58 g/mol) is not. The molar mass calculator handles both. The footer gives it away.

---

MIT © 2026
