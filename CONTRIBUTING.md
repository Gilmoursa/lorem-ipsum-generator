# Contributing

Thanks for your interest in contributing to Lorem Ipsum Generator! Here's how to get involved.

---

## Getting started

1. Fork the repository on GitHub.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/lorem-ipsum-generator.git
   cd lorem-ipsum-generator
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

---

## Ways to contribute

### Add a new theme

Word banks live in [`src/data/wordBanks.js`](src/data/wordBanks.js). To add a theme:

1. Add a new entry to the `wordBanks` object with a `name` and a `words` array (aim for 60–80 words).
2. The theme will appear automatically in the UI — no other changes needed.

Example:

```js
space: {
  name: "Space",
  words: [
    "nebula", "quasar", "exoplanet", "stellar", "orbit", ...
  ],
},
```

### Fix a bug

- Open an issue first if the fix is non-trivial, so it can be discussed before you invest time.
- Keep the fix focused — avoid unrelated cleanups in the same PR.

### Suggest a feature

Open an issue with a clear description of the problem and your proposed solution. Feature requests are welcome, but small focused additions are most likely to be merged.

---

## Pull request guidelines

- Branch from `main` and give your branch a short descriptive name (e.g. `add-space-theme`, `fix-copy-button`).
- Keep PRs small and focused on a single change.
- Make sure `npm run build` passes before submitting.
- Update `CHANGELOG.md` under an `[Unreleased]` heading with a brief note about your change.

---

## Code style

- No comments unless the *why* is non-obvious.
- No new dependencies without a clear justification.
- CSS goes in `App.css` using the existing custom-property system for light/dark support.

---

## Reporting issues

Use [GitHub Issues](https://github.com/Gilmoursa/lorem-ipsum-generator/issues). Include:

- What you expected to happen.
- What actually happened.
- Steps to reproduce, browser/OS if relevant.
