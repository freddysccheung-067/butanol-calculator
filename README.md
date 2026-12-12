# 🧪 Periodic Table — Butanol Calculator

An over-engineered interactive periodic table built with React, TypeScript, Tailwind CSS v4, Framer Motion, and Recharts.

> **Why "Butanol Calculator"?** The repo name is an inside joke. Butanol (`C₄H₉OH`, ~74 g/mol) is an *alcohol* with a hydroxyl group — not to be confused with butane (`C₄H₁₀`, ~58 g/mol), a plain alkane gas. The built-in molar mass calculator handles both seamlessly. Click the 🧪 card in the app for the full explanation.

---

## 🚀 Quick start

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or later.

```bash
# Clone
git clone https://github.com/freddysccheung-067/butanol-calculator.git
cd butanol-calculator

# Install dependencies
npm install

# Start dev server (hot reload)
npm run dev
```

Open **http://localhost:5173**.

### One-command build + preview

```bash
npm install && npm run build && npm run preview
```

Open **http://localhost:4173**.

### Setup script (guided)

```bash
node setup.mjs
```

Installs, builds, and starts the preview server automatically.

---

## ✨ Features

- **118 elements** — full grid with lanthanide/actinide rows, responsive layout
- **Phase simulator** — temperature slider (K / °C / °F) with presets; every tile shows whether the element is solid, liquid, or gas at the chosen temperature
- **8 heatmap modes** — electronegativity, atomic radius, ionization energy, density, melting/boiling points, atomic mass, discovery year
- **Trend chart** — scatter plot of any periodic property vs atomic number (Z), color-coded by category
- **Element inspector** — Bohr orbital shell SVG, full electron config breakdown, isotopes with half-lives, oxidation states, etymology, real-world uses
- **Side-by-side comparison** — pin up to 3 elements; sticky bottom drawer with 14 properties
- **Molar mass calculator** — parses parentheses, hydrates (`CuSO₄·5H₂O` / `*5H2O`), try `C4H10` and `C4H9OH`; double-click any tile to append its symbol
- **Command palette** — `Ctrl+K` / `⌘K` to jump to any element, toggle heatmaps, set temperature presets, or open tools
- **URL state sync** — selected element, heatmap mode, temperature, and view are encoded in the URL

---

## ⌨️ Keyboard shortcuts

| Key | Action |
|-----|--------|
| `Ctrl+K` / `⌘K` | Open command palette |
| `Escape` | Close drawer / deselect element |
| `Enter` / `Space` on tile | Select element |
| `P` on focused tile | Pin for comparison |
| Double-click tile | Append symbol to molar mass calculator |
| Right-click tile | Pin / unpin |

---

## 📦 Deploy

```bash
npm run build
```

Output is in `dist/` — a fully static site. Drop it on GitHub Pages, Netlify, Vercel, or any static host.

---

## 🛠 Stack

- **React 19** + **TypeScript 7**
- **Vite 8** + **@tailwindcss/vite** (Tailwind CSS v4)
- **Framer Motion 15** — tile animations, drawer transitions
- **Lucide React** — icons
- **Recharts 3** — trend chart
- **periodic-table** npm — element data source (118 elements)
