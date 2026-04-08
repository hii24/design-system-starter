<div align="center">

# 🎨 design-system-starter

**Production-grade design system starter — React + TypeScript + Storybook + Vite + dark mode out of the box**

_The starter I extracted after building component libraries for 3 different teams. Every "table-stakes" thing already wired up._

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=fff)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=fff)](https://vitejs.dev)
[![Storybook](https://img.shields.io/badge/Storybook-8.x-FF4785?style=for-the-badge&logo=storybook&logoColor=fff)](https://storybook.js.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-00C853?style=for-the-badge)](LICENSE)

</div>

---

## ✨ What's already wired

This isn't another "here's a button component" template. It's everything you'd otherwise spend a week wiring up:

| ✅ | Feature |
|---|---|
| 🎨 | **Token-driven theming** — colors, spacing, radii, shadows in CSS custom properties |
| 🌙 | **Dark mode** — automatic OS detection + manual override, no FOUC |
| 📱 | **Responsive primitives** — breakpoint utils, fluid typography, container queries |
| ♿ | **Accessibility-first** — focus rings, ARIA roles, keyboard nav baked into every component |
| 📦 | **Tree-shakable build** — ESM + CJS, per-component imports, sub-2KB gzip components |
| 🧪 | **Visual regression testing** — Chromatic + Storybook + Playwright wired |
| 📚 | **Auto-generated docs** — props tables from TypeScript, MDX guides, design token reference |
| 🚀 | **NPM publish pipeline** — semantic-release, changesets, auto-changelog |
| 🎭 | **8 starter components** — Button, Input, Modal, Tooltip, Tabs, Toast, Select, Card |
| 🤖 | **AI-friendly props** — every component has a `data-component` attribute for automated UI testing |

## 🎬 Live preview

```
npm run storybook
```

Opens Storybook at `localhost:6006` with all components, theme switcher, viewport tester, and a11y panel.

## 🏗️ Architecture

```mermaid
flowchart TB
    A[design-tokens/] -->|build:tokens| B[CSS variables]
    A -->|build:tokens| C[TS theme types]
    B --> D[Component CSS]
    C --> D
    D --> E[Component library]
    E --> F[Storybook]
    E --> G[NPM package]
    G --> H[Consumer apps]
    F --> I[Chromatic visual diff]
```

## 📁 Structure

```
design-system-starter/
├── src/
│   ├── tokens/                  # design tokens (single source of truth)
│   │   ├── colors.ts
│   │   ├── spacing.ts
│   │   └── typography.ts
│   ├── components/              # one folder per component
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.css
│   │   │   ├── Button.stories.tsx
│   │   │   └── Button.test.tsx
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Tooltip/
│   │   └── ...
│   ├── hooks/                   # useTheme, useMediaQuery, useFocusTrap, etc.
│   ├── utils/
│   └── index.ts                 # public API
├── .storybook/
├── .changeset/                  # release notes per change
├── vite.config.ts
└── package.json
```

## 🚀 Quick start

```bash
# Use as a template
npx degit hii24/design-system-starter my-design-system
cd my-design-system
npm install

# Develop in Storybook
npm run storybook

# Build the library
npm run build

# Test (unit + visual)
npm test
npm run test:visual

# Publish to NPM
npm run release
```

## 🎨 Theming

Themes are defined as plain CSS custom properties — no `ThemeProvider` wrapper, no runtime cost:

```css
[data-theme="light"] {
  --color-bg: #ffffff;
  --color-text: #0a0a0a;
  --color-primary: #00f7ff;
  /* ... */
}

[data-theme="dark"] {
  --color-bg: #0a0a0a;
  --color-text: #f5f5f5;
  --color-primary: #00f7ff;
}
```

Switch themes in JS:

```ts
import { useTheme } from "design-system-starter";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
    Toggle
  </button>;
}
```

## 📦 Use a single component without bundling everything

```ts
// imports just Button + its CSS, not the whole library
import { Button } from "design-system-starter/Button";
```

## 🧪 Visual regression

Storybook stories double as visual regression tests via Chromatic:

```bash
npm run chromatic
# → Opens diff viewer with side-by-side comparison
# → CI blocks the PR if any visual change wasn't approved
```

## 🎯 Why this exists

I've built component libraries for 3 different companies. Each time I rewrote the same boilerplate: token build pipeline, theming, dark mode, Storybook config, visual regression, NPM publish flow, a11y test setup. Eventually I extracted the boilerplate into this starter — everything table-stakes, none of the opinionated business stuff.

This is **v1.2** — v1.0 was just Vite + Storybook. v1.1 added Chromatic + Playwright visual regression. v1.2 added per-component tree-shaking and the AI-friendly `data-component` attribute (for automated MCP-driven UI testing).

## 📜 License

MIT

## 👋 Author

Built by [@hii24](https://github.com/hii24) · Frontend Engineer · 5+ years building component libraries

## v1.2 changelog
- 🆕 Per-component imports for tree-shaking (`import { Button } from 'design-system-starter/Button'`)
- 🤖 Added `data-component` attribute on every component for AI-driven UI testing (works with mcp-react-devtools)
- 🐛 Fixed FOUC on dark-mode load by inlining theme detection script

