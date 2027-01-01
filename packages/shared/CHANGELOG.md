# @maple-design/shared-vue

## 1.15.0

No changes in this release.

## 1.14.0

No changes in this release.

## 1.13.0

No changes in this release.

## 1.12.2

No changes in this release.

## 1.12.1

No changes in this release.

## 1.12.0

No changes in this release.

## 1.11.0

No changes in this release.

## 1.10.1

No changes in this release.

## 1.10.0

No changes in this release.

## 1.9.0

No changes in this release.

## 1.8.6

No changes in this release.

## 1.8.5

No changes in this release.

## 1.8.4

No changes in this release.

## 1.8.3

No changes in this release.

## 1.8.2

No changes in this release.

## 1.8.1

No changes in this release.

## 1.8.0

No changes in this release.

## 1.7.0

### Patch Changes

- [#85](https://github.com/sparknest-team/maple-design-mobile/pull/85) [`3770950`](https://github.com/sparknest-team/maple-design-mobile/commit/377095098ce4c00c4f592eb03a5fb76b6a4d4981) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Move native attributes directly onto Input, InputNumber, AutoComplete, Search, Radio and Textarea. Replace the single-input `input-attrs` and `textarea-attrs` objects with direct bindings. FormItem accepts `for` to associate its label with a control.

  For Trigger, Tooltip and Popover, put authored attributes on the trigger element. Use the `reference` slot and `bindReference(attributes)` for a nested trigger or a component that does not forward attributes to its trigger. This replaces the public `reference-attrs` prop and SSR HTML parsing.

  Publish ES2019 JavaScript for ui-vue, shared-vue and use-vue. UI consumers no longer receive the Trigger dependency on parse5 and entities.

  DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.

## 1.6.0

No changes in this release.

## 1.5.2

### Patch Changes

- [#78](https://github.com/sparknest-team/maple-design-mobile/pull/78) [`c690824`](https://github.com/sparknest-team/maple-design-mobile/commit/c6908247336b44598699feedc8b18adcc04ff0ff) Thanks [@sparknest-team](https://github.com/sparknest-team)! - perf: 还原 shared 里的紧凑实现（camelize / kebabCase / pascalCase / predicates / namespace.n / classes），修复图标入口 bundle 超出体积预算；与 Cedar 侧源码保持一致

## 1.5.1

No changes in this release.

## 1.5.0

No changes in this release.

## 1.4.11

No changes in this release.

## 1.4.10

No changes in this release.

## 1.4.9

### Patch Changes

- [#61](https://github.com/sparknest-team/maple-design-mobile/pull/61) [`eb8a82b`](https://github.com/sparknest-team/maple-design-mobile/commit/eb8a82b0894b6f107c9d4a52a361c99d56b679fb) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 文档站迁移到 VuePress 并统一组件库打包流程：

  - 文档站由 maple-cli 自有 SPA 改为 VuePress 构建（`packages/ui/site`），与 Cedar 使用同一套共享构建工具（`@sparknest/vuepress-plugins-vue`）。
  - 移除 CLI 内的 SPA 站点与其 50 万行生成产物，CLI 只保留编译与文档构建职责。
  - 组件运行时、交互测试与文档示例同步更新；`vite-plugins` 的 markdown 处理对齐共享实现。

  发布包内容因此发生变化，十个公开包统一 patch 升级。

## 1.4.8

## 1.4.7

## 1.4.6

## 1.4.5

## 1.4.4

## 1.4.3

## 1.4.2

## 1.4.1

## 1.2.0

### Minor Changes

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.
