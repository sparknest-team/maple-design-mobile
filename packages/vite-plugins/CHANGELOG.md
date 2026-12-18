# @maple-design/vite-plugins-vue

## 1.11.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.11.0

## 1.10.1

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.10.1

## 1.10.0

### Patch Changes

- [#118](https://github.com/sparknest-team/maple-design-mobile/pull/118) [`d7cd30d`](https://github.com/sparknest-team/maple-design-mobile/commit/d7cd30d1eafb8df8bf6e3c41f0770aac7dd80f35) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-vue` tooling to `1.12.0`:

  - Remove `patches/ui-build-js-target.patch` and `patchedDependencies` now that `jsTarget` and `minifyUmd` are built into `@sparknest/ui-build-vue`.
  - Switch docs search in `DocsShell` to lazy `searchIndexUrl` (`/__docs-search.json`), trimming the docs entry bundle.
  - Export `mapleDemoMarkdown` (retaining `vuepressDemoMarkdown` as deprecated alias) and use it in `vite.docs.config.mts`.

- [#120](https://github.com/sparknest-team/maple-design-mobile/pull/120) [`99782e2`](https://github.com/sparknest-team/maple-design-mobile/commit/99782e2ad0f57c39ef3dd614eb4ec83c745ab6c5) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Optimize Maple Vue documentation site architecture:

  - Upgrade `@sparknest/*-vue` to `^1.13.0` to enable built-in SSG route pre-rendering (`<title>`, `<meta name="description">`, and semantic pre-rendered Markdown HTML per route).
  - Replace `@maple-design/vite-plugins-vue`'s `mapleDemoMarkdown` / `vuepressDemoMarkdown` bridge layer with native `expandGroupedDemoMarkdown` from `@sparknest/ui-doc-preview-vue/vite` and remove the obsolete bridge exports.
  - Load `component-catalog.json` lazily as a static hashed JSON asset (`?url` + `fetch`) instead of bundling 2.0 MB JSON into JS chunks.
  - Configure Rolldown `codeSplitting` vendor groups (`vendor-vue`, `vendor-docs-shell`, `vendor-highlight`) for better caching and smaller entry chunks.

- Updated dependencies []:
  - @maple-design/shared-vue@1.10.0

## 1.9.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.9.0

## 1.8.6

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.8.6

## 1.8.5

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.8.5

## 1.8.4

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.8.4

## 1.8.3

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.8.3

## 1.8.2

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.8.2

## 1.8.1

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.8.1

## 1.8.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.8.0

## 1.7.0

### Patch Changes

- Updated dependencies [[`3770950`](https://github.com/sparknest-team/maple-design-mobile/commit/377095098ce4c00c4f592eb03a5fb76b6a4d4981)]:
  - @maple-design/shared-vue@1.7.0

## 1.6.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.6.0

## 1.5.2

### Patch Changes

- Updated dependencies [[`c690824`](https://github.com/sparknest-team/maple-design-mobile/commit/c6908247336b44598699feedc8b18adcc04ff0ff)]:
  - @maple-design/shared-vue@1.5.2

## 1.5.1

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.5.1

## 1.5.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.5.0

## 1.4.11

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.11

## 1.4.10

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.10

## 1.4.9

### Patch Changes

- [#61](https://github.com/sparknest-team/maple-design-mobile/pull/61) [`eb8a82b`](https://github.com/sparknest-team/maple-design-mobile/commit/eb8a82b0894b6f107c9d4a52a361c99d56b679fb) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 文档站迁移到 VuePress 并统一组件库打包流程：

  - 文档站由 maple-cli 自有 SPA 改为 VuePress 构建（`packages/ui/site`），与 Cedar 使用同一套共享构建工具（`@sparknest/vuepress-plugins-vue`）。
  - 移除 CLI 内的 SPA 站点与其 50 万行生成产物，CLI 只保留编译与文档构建职责。
  - 组件运行时、交互测试与文档示例同步更新；`vite-plugins` 的 markdown 处理对齐共享实现。

  发布包内容因此发生变化，十个公开包统一 patch 升级。

- Updated dependencies [[`eb8a82b`](https://github.com/sparknest-team/maple-design-mobile/commit/eb8a82b0894b6f107c9d4a52a361c99d56b679fb)]:
  - @maple-design/shared-vue@1.4.9

## 1.4.8

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.8

## 1.4.7

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.7

## 1.4.6

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.6

## 1.4.5

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.5

## 1.4.4

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.4

## 1.4.3

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.3

## 1.4.2

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.2

## 1.4.1

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.4.1

## 1.2.0

### Minor Changes

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.

### Patch Changes

- Updated dependencies [[`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012)]:
  - @maple-design/shared-vue@1.2.0
