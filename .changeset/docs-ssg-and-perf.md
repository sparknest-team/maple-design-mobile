---
'@maple-design/ui-vue': patch
'@maple-design/vite-plugins-vue': patch
---

Optimize Maple Vue documentation site architecture:

- Upgrade `@sparknest/*-vue` to `^1.13.0` to enable built-in SSG route pre-rendering (`<title>`, `<meta name="description">`, and semantic pre-rendered Markdown HTML per route).
- Replace `@maple-design/vite-plugins-vue`'s `mapleDemoMarkdown` / `vuepressDemoMarkdown` bridge layer with native `expandGroupedDemoMarkdown` from `@sparknest/ui-doc-preview-vue/vite` and remove the obsolete bridge exports.
- Load `component-catalog.json` lazily as a static hashed JSON asset (`?url` + `fetch`) instead of bundling 2.0 MB JSON into JS chunks.
- Configure Rolldown `codeSplitting` vendor groups (`vendor-vue`, `vendor-docs-shell`, `vendor-highlight`) for better caching and smaller entry chunks.
