<!-- README template: edit prose and headings here.
{{AWESOME_TABLE}} and {{POSTS_TABLE}} each expand to a generated Markdown table.
Place each placeholder exactly once, on its own line. Headings remain editable.
Generate with node scripts/generate-readme.mjs after syncing posts.
-->
# VCC Awesome

https://vcc-szu.github.io/

Data: data/ (single source). UI: src/. Assets: public/assets/. Scripts: scripts/.

Run npm ci then npm run dev. Build: npm run build.

Edit data/awesome.json to maintain Awesome entries. Each entry has an ID, title, short description, time, a single preview image path relative to public/, one topic, tags, and at least one downloadable Code or Dataset resource. Use Research Work for papers, research code, and datasets. Use Toykit for skills and tools. Use YYYY-MM-DD for a known publication or release date, or YYYY when only the year is known. Put display text such as SIGGRAPH 2026 in the description. Give multiple links of the same type distinct labels. Keep existing IDs stable. The website, README, and RSS use the same resource list.

Use the pinned and ordinary tags listed in data/awesome_filters.json. Start with the main research task or area and add 2D or 3D when it describes the work itself. The filter shows pinned tags first and selects ordinary tags for the collapsed list by frequency across the full catalog.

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
