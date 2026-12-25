<!-- README template: edit prose and headings here.
{{AWESOME_TABLE}} expands to a domain table of contents and one preview table per domain.
{{POSTS_TABLE}} expands to a generated Markdown table.
Place each placeholder exactly once, on its own line. Headings remain editable.
Generate with node scripts/generate-readme.mjs after syncing posts.
-->
# VCC Awesome

https://vcc-szu.github.io/

Data: data/ (single source). UI: src/. Assets: public/assets/. Scripts: scripts/.

Run npm ci then npm run dev. Build: npm run build.

Maintain research papers in `data/vcc_research_db.csv`. Keep existing IDs stable and use a four-digit meeting or publication year. Put preview images in `public/assets/` and enter paths relative to `public/`. Separate multiple images or links with semicolons. Awesome includes papers with a code or dataset link and uses the first image. README tables show that preview, the abbreviated venue and year, and Paper, Code, Dataset, and Demo links when present. Shortcut, Awesome, the README and RSS all use the same CSV.

Source repository: https://github.com/vcc-szu/vcc-szu.github.io

## Maintain Posts
Edit data/posts.json to select organization discussion URLs in display order. GitHub Actions synchronizes public discussion summaries at deployment and daily. Locally run node scripts/sync-posts.mjs with gh authenticated before npm run dev. Discussion content remains on GitHub.

Each posts.json entry supports tags: an array of text labels, e.g. ["Guide", "GitHub"]. Tags are collected automatically for Posts filters; multiple selected tags must all match. Search includes title, full text, author and tags.

Posts may define an optional summary string in data/posts.json. Cards show only this editorial summary; missing or empty summaries render no preview.

Run `node scripts/sync-posts.mjs` then `node scripts/generate-readme.mjs` to refresh the tables locally. Edit README_HANDCRAFT.md for README prose and layout. README.md is generated; do not edit it directly.

## Awesome

{{AWESOME_TABLE}}

## Posts

{{POSTS_TABLE}}
