# Syed Abdul Raqeeb — Maximalist Neumorphism Portfolio

Live site: **https://raqeebsyedcr7.github.io/**  
License: **[MIT License](./LICENSE)** — completely free to fork, copy, customize, and deploy for your own portfolio.

Built with **React 18**, **Vite 7**, **Tailwind CSS**, **Framer Motion**, and **Three.js** WebGL crystal geometry, deployed automatically via GitHub Actions (`.github/workflows/deploy.yml`) to GitHub Pages.

## Features
- **Maximalist Neumorphism (Soft UI):** Sculpted extruded surfaces, tactile depressing pills, and carved inset wells across three architectural themes (**Cool Clay**, **Obsidian Soft**, and **Warm Clay**).
- **Interactive Three.js 3D Canvas:** Pointer-tracked geometric wireframe polyhedron, torus lattice, and subtle particle field rendered behind the matte clay layout.
- **Architectural Navigation Dock:** Corner-bracket hover detection, live GST Dubai clock, smooth gliding playhead track, theme switcher, and `Ctrl+K` / `Cmd+K` Command Palette.
- **Filterable Bento Showcase & Inspector Modal:** Category filtering, schematic SVG project previews, KPI cards, and expandable career timeline.
- **Interactive Brief Composer:** Instant clipboard copy buttons paired with pre-filled Email and WhatsApp outreach generation.

## Quick Start & Make It Yours

1. **Fork or clone the repository:**
   ```bash
   git clone https://github.com/RaqeebSyedCR7/RaqeebSyedCR7.github.io.git
   cd RaqeebSyedCR7.github.io
   ```
2. **Install dependencies and preview locally:**
   ```bash
   npm install
   npm run dev
   ```
   To create a production build locally:
   ```bash
   npm run build
   ```
3. **Replace content with your details:**
   Edit `src/data/portfolioData.js` to customize `PROFILE`, `IMPACT_KPIS`, `MARQUEE_TOP` / `MARQUEE_BOTTOM`, `SERVICES`, `PROJECTS`, `EXPERIENCES`, `SKILL_GROUPS`, `EDUCATION`, `CERTIFICATIONS`, `ADDITIONAL_INFO`, and `RECOMMENDATION`.
4. **Customize theme colors & metadata:**
   - Update color palettes and 3D lighting hex values in `src/data/themes.js` and `src/index.css`.
   - Update `<title>`, Open Graph tags, and description in `index.html`.
5. **Deploy free on GitHub Pages:**
   - Rename your forked repo to `<your-github-username>.github.io` (or keep any repo name if deploying as a project site).
   - In GitHub, go to **Settings → Pages → Source** and select **GitHub Actions**. Every push to `main` automatically builds and deploys via `.github/workflows/deploy.yml`.

## License
Released under the **[MIT License](./LICENSE)** (`Copyright (c) 2026 Syed Abdul Raqeeb`). You are free to use, modify, and publish your own version with attribution.
