# Adding Dated Entries

To add a new dated thought, fragment, contradiction, or revisit to the archive:

1. Create a new `.md` file in this `entries/` folder using the naming format `YYYY-MM-DD-short-title.md` (or use the **+ Add Entry** drawer inside the website and click **Download .md**).
2. Include frontmatter at the top:

```markdown
---
date: 2026-12-10
title: A short title for the fragment
kind: fragment
voice: direct
revisits: ""
---

Write your thoughts in your own words. Fragments, unfinished questions, and contradictions are welcome.
```

Supported `kind` values: `fragment`, `reflection`, `contradiction`, `revisit`, `question`, `snapshot`.
Supported `voice` values: `direct`, `interpretation`, `lens`.

### Bilingual (Vietnamese) Entries

To provide a Vietnamese translation for an entry, add a matching file ending in `.vi.md` (for example, `2026-12-10-short-title.vi.md`). If only one language version exists, it will automatically appear as a fallback in both languages.

3. Run `npm run build` to refresh the website data from `personal-philosophy-archive.md`, `personal-philosophy-archive.vi.md`, and `entries/*.md`.

