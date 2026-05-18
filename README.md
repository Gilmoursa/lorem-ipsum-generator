# Lorem Ipsum Generator

A clean, themeable placeholder text generator built with React + Vite and hosted on GitHub Pages.

**Live app:** [https://Gilmoursa.github.io/lorem-ipsum-generator/](https://Gilmoursa.github.io/lorem-ipsum-generator/)

---

## Features

- **5 Themes** — Classic, Food, Technology, Medicine, Literature. Each theme has its own curated word bank that gives generated text a distinct flavor.
- **3 Output types** — Paragraphs, Sentences, or Words. Switch between them and the count range adjusts automatically.
- **Adjustable count** — Use the slider or type a number directly. Ranges: 1–20 paragraphs, 1–50 sentences, 10–500 words.
- **Classic opening** — Optionally prepend the traditional "Lorem ipsum dolor sit amet, consectetur adipiscing elit." opener to any output.
- **Copy to clipboard** — One-click copy of the full generated text.
- **Dark mode** — Toggle between light and dark themes. The preference applies immediately with no page reload.
- **Fully responsive** — Works on desktop, tablet, and mobile.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | [React 19](https://react.dev/) |
| Build tool | [Vite 8](https://vite.dev/) |
| Deployment | [GitHub Pages](https://pages.github.com/) via `gh-pages` |
| Language | JavaScript (ES modules) |
| Styling | Plain CSS with CSS custom properties (no framework) |

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Local development

```bash
git clone https://github.com/Gilmoursa/lorem-ipsum-generator.git
cd lorem-ipsum-generator
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Build for production

```bash
npm run build
```

Output goes to `dist/`.

### Deploy to GitHub Pages

```bash
npm run deploy
```

This runs `npm run build` first (via the `predeploy` script), then pushes the `dist/` folder to the `gh-pages` branch.

---

## Project Structure

```
lorem-ipsum-generator/
├── src/
│   ├── data/
│   │   └── wordBanks.js   # Word banks and text generation logic
│   ├── App.jsx            # Main application component
│   ├── App.css            # Component styles + light/dark theme variables
│   └── index.css          # Global reset
├── index.html
├── vite.config.js
└── package.json
```

---

## Attribution

Built by **Austin Gilmour**.

---

## License

MIT — see [LICENSE](LICENSE) for details.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
