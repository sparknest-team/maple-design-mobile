# @maple-design/use-vue

## 1.15.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.15.0

## 1.14.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.14.0

## 1.13.0

### Patch Changes

- [#142](https://github.com/sparknest-team/maple-design-mobile/pull/142) [`51a247a`](https://github.com/sparknest-team/maple-design-mobile/commit/51a247aa93051d788567d75f4a8cfe67017b23e9) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-vue` to `^1.18.0`, remove legacy `--mp-color-*` pseudo-semantic CSS variable aliases in favor of canonical `--mp-sys-color-*` tokens, standardize component & internal CSS variables to zero-abbreviation and property-before-state suffix ordering, emit W3C DTCG `$description` comments in `system.less`, and reorganize documentation sidebar navigation into "Themes and Foundations" and "Utilities and Atomic CSS".
- Updated dependencies []:
  - @maple-design/shared-vue@1.13.0

## 1.12.2

### Patch Changes

- [#141](https://github.com/sparknest-team/maple-design-mobile/pull/141) [`d28b900`](https://github.com/sparknest-team/maple-design-mobile/commit/d28b900e28d22ba19203f8cab1ab596c71ce8049) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align temporal picker presentations, canonical component token CSS variables, touch-emulator core entry, alignment & token documentation, MCP snapshot tooling, and upgrade `@sparknest/*-vue` to `^1.17.3`.
- Updated dependencies []:
  - @maple-design/shared-vue@1.12.2

## 1.12.1

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.12.1

## 1.12.0

### Patch Changes

- Updated dependencies []:
  - @maple-design/shared-vue@1.12.0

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

- [#85](https://github.com/sparknest-team/maple-design-mobile/pull/85) [`3770950`](https://github.com/sparknest-team/maple-design-mobile/commit/377095098ce4c00c4f592eb03a5fb76b6a4d4981) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Move native attributes directly onto Input, InputNumber, AutoComplete, Search, Radio and Textarea. Replace the single-input `input-attrs` and `textarea-attrs` objects with direct bindings. FormItem accepts `for` to associate its label with a control.

  For Trigger, Tooltip and Popover, put authored attributes on the trigger element. Use the `reference` slot and `bindReference(attributes)` for a nested trigger or a component that does not forward attributes to its trigger. This replaces the public `reference-attrs` prop and SSR HTML parsing.

  Publish ES2019 JavaScript for ui-vue, shared-vue and use-vue. UI consumers no longer receive the Trigger dependency on parse5 and entities.

  DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.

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

## 1.2.2

### Patch Changes

- [#7](https://github.com/loca-spirit/maple-design-mobile/pull/7) [`9133140`](https://github.com/loca-spirit/maple-design-mobile/commit/9133140e0ff5bb6bdb2a5547e1ede70dc6ddc8d0) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.

## 1.2.0

### Minor Changes

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Develop with Vue 3.5.45 while supporting consumers on Vue 3.2.47 and later Vue 3 releases. Preserve compatible component IDs and public declarations, and gate releases on packed runtime and type compatibility checks.

  The minimum supported Vue version is 3.2.47. Consumers on Vue 3.2.0–3.2.46 must update Vue before installing this 1.x release.

### Patch Changes

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.

- Updated dependencies [[`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012)]:
  - @maple-design/shared-vue@1.2.0
