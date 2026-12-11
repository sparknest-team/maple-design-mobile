---
'@maple-design/ui-vue': patch
'@maple-design/vite-plugins-vue': patch
---

Upgrade `@sparknest/*-vue` tooling to `1.12.0`:

- Remove `patches/ui-build-js-target.patch` and `patchedDependencies` now that `jsTarget` and `minifyUmd` are built into `@sparknest/ui-build-vue`.
- Switch docs search in `DocsShell` to lazy `searchIndexUrl` (`/__docs-search.json`), trimming the docs entry bundle.
- Export `mapleDemoMarkdown` (retaining `vuepressDemoMarkdown` as deprecated alias) and use it in `vite.docs.config.mts`.
