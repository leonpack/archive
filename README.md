# Τὰ εἰς ἑαυτόν — A Personal Philosophy Portfolio

A living bilingual (**English / Tiếng Việt**) personal portfolio of thought, built from Markdown with zero runtime dependencies and deployed automatically to GitHub Pages.

- **Repository:** [leonpack/archive](https://github.com/leonpack/archive)
- **Live Site:** `https://leonpack.github.io/archive/`

## How to Publish New Thoughts

1. Open the website (on phone or desktop) and tap **`+ Write Note`** / **`+ Note`**.
2. Write your dated fragment, reflection, contradiction, or revisit.
3. Tap **`Publish on GitHub ↗`** — this opens GitHub's editor with the filename (`entries/YYYY-MM-DD-title.md`) and Markdown frontmatter already pre-filled.
4. Tap **Commit changes** on GitHub. The GitHub Action (`.github/workflows/deploy.yml`) automatically runs `npm run build` and deploys your updated site in ~20 seconds.

## One-Time GitHub Pages Setup

After pushing this repository to `https://github.com/leonpack/archive`:

1. Go to **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Wait for the **Build and Deploy to GitHub Pages** workflow to finish — your portfolio will be live at `https://leonpack.github.io/archive/`.

## Local Development

```bash
npm run build   # Rebuilds assets/archive-data.js from *.md and entries/*.md
npm run dev     # Starts local preview server at http://127.0.0.1:4173
```

