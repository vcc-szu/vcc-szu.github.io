# VCC Awesome

https://vcc-szu.github.io/

Data: data/ (single source). UI: src/. Assets: public/assets/. Scripts: scripts/.

Run npm ci then npm run dev. Build: npm run build.

Edit data/paper_catalog.json and dictionaries, preserve paper IDs, and push main to publish. Pages fetches /data/ at runtime. RSS is regenerated from the same data during every build.

Source repository: https://github.com/vcc-szu/vcc-szu.github.io

## Posts
Edit data/posts.json to select organization discussion URLs in display order. The featured flag adds a label. GitHub Actions synchronizes public discussion summaries at deployment and daily. Locally run node scripts/sync-posts.mjs with gh authenticated before npm run dev. Discussion content remains on GitHub.

Each posts.json entry supports tags: an array of text labels, e.g. ["Guide", "GitHub"]. Tags are collected automatically for Posts filters; multiple selected tags must all match. Search includes title, full text, author and tags.

Posts may define an optional summary string in data/posts.json. Cards show only this editorial summary; missing or empty summaries render no preview.
