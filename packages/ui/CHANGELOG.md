# @maple-design/ui-vue

## 1.15.0

### Minor Changes

- [#147](https://github.com/sparknest-team/maple-design-mobile/pull/147) [`28e88a8`](https://github.com/sparknest-team/maple-design-mobile/commit/28e88a8cda991864593ef5110bbbddfaa1ab9e11) Thanks [@sparknest-team](https://github.com/sparknest-team)! - feat(ui): integrate `@sparknest/map-core` Map engine, align 6 built-in locales, fix `Themes.firefly` & 16-option `Themes.fromSeed` DTCG tokens, and standardize `0`-based `index`, `before*` async guards, `resolveUrl`, and `Upload` `request` contracts

### Patch Changes

- Updated dependencies []:
  - @maple-design/icons-vue@1.15.0
  - @maple-design/shared-vue@1.15.0
  - @maple-design/use-vue@1.15.0

## 1.14.0

### Minor Changes

- [#144](https://github.com/sparknest-team/maple-design-mobile/pull/144) [`ebbfaf1`](https://github.com/sparknest-team/maple-design-mobile/commit/ebbfaf122685173f5fdd4f6bf2a1461737b7f5a0) Thanks [@sparknest-team](https://github.com/sparknest-team)! - feat(ui,cli): standardize package and CLI library generator on `"type": "module"` ESM-first dual format (`es/**/*.js` + `lib/**/*.cjs` + paired `.d.ts`/`.d.cts`) and expand bundler on-demand & platform compatibility docs (Vite, Rsbuild, Rspack, Webpack 5 / Vue CLI 5, Rollup, and clean Webpack 4 / Vue CLI 4 integration)

### Patch Changes

- Updated dependencies []:
  - @maple-design/icons-vue@1.14.0
  - @maple-design/shared-vue@1.14.0
  - @maple-design/use-vue@1.14.0

## 1.13.0

### Minor Changes

- [#142](https://github.com/sparknest-team/maple-design-mobile/pull/142) [`51a247a`](https://github.com/sparknest-team/maple-design-mobile/commit/51a247aa93051d788567d75f4a8cfe67017b23e9) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade `@sparknest/*-vue` to `^1.18.0`, remove legacy `--mp-color-*` pseudo-semantic CSS variable aliases in favor of canonical `--mp-sys-color-*` tokens, standardize component & internal CSS variables to zero-abbreviation and property-before-state suffix ordering, emit W3C DTCG `$description` comments in `system.less`, and reorganize documentation sidebar navigation into "Themes and Foundations" and "Utilities and Atomic CSS".

### Patch Changes

- Updated dependencies [[`51a247a`](https://github.com/sparknest-team/maple-design-mobile/commit/51a247aa93051d788567d75f4a8cfe67017b23e9)]:
  - @maple-design/icons-vue@1.13.0
  - @maple-design/use-vue@1.13.0
  - @maple-design/shared-vue@1.13.0

## 1.12.2

### Patch Changes

- [#139](https://github.com/sparknest-team/maple-design-mobile/pull/139) [`6d733d8`](https://github.com/sparknest-team/maple-design-mobile/commit/6d733d8d29319bc4ac535c6da4d017976f91af31) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align Steps vertical layout and expand 11-scenario mobile practice demos with `@sparknest/*-vue` 1.17.1.

- [#141](https://github.com/sparknest-team/maple-design-mobile/pull/141) [`d28b900`](https://github.com/sparknest-team/maple-design-mobile/commit/d28b900e28d22ba19203f8cab1ab596c71ce8049) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align temporal picker presentations, canonical component token CSS variables, touch-emulator core entry, alignment & token documentation, MCP snapshot tooling, and upgrade `@sparknest/*-vue` to `^1.17.3`.
- Updated dependencies [[`d28b900`](https://github.com/sparknest-team/maple-design-mobile/commit/d28b900e28d22ba19203f8cab1ab596c71ce8049)]:
  - @maple-design/icons-vue@1.12.2
  - @maple-design/use-vue@1.12.2
  - @maple-design/shared-vue@1.12.2

## 1.12.1

### Patch Changes

- [#134](https://github.com/sparknest-team/maple-design-mobile/pull/134) [`827fec6`](https://github.com/sparknest-team/maple-design-mobile/commit/827fec606ae33e1f33ed87a24a4a6c8c02ea2572) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Pre-reserve root scrollbar padding before applying overflow hidden to prevent scroll position jumps.
- Updated dependencies []:
  - @maple-design/icons-vue@1.12.1
  - @maple-design/shared-vue@1.12.1
  - @maple-design/use-vue@1.12.1

## 1.12.0

### Minor Changes

- [#130](https://github.com/sparknest-team/maple-design-mobile/pull/130) [`4d05c4d`](https://github.com/sparknest-team/maple-design-mobile/commit/4d05c4d8efa23f2bdb084726a8a2de892bc24286) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Upgrade CSS tokens to W3C DTCG 2025.10 with OKLCH `Themes.fromSeed()`, retire bare RGB channel tokens, and refactor multi-axis components (`Button`, `Alert`, `NoticeBar`, `Tag`, `Badge`, `Message`, `Switch`, `Section`, `Progress`, `ProgressGroup`, `InputFeedback`) to explicit prefixed BEM modifiers and orthogonal internal custom property registers.

- [#132](https://github.com/sparknest-team/maple-design-mobile/pull/132) [`79b4a65`](https://github.com/sparknest-team/maple-design-mobile/commit/79b4a65d5a73f43285f0df608ebbc8ddaad5b50e) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Enforce strict zero-abbreviation CSS variable naming across all component tokens and internal registers (`-background-color`, `-border-radius`, `-padding-horizontal`/`-padding-vertical`, property-suffix ordering, full-word internal registers) and bump `@sparknest/*` tooling dependencies to `^1.17.0`.

### Patch Changes

- Updated dependencies []:
  - @maple-design/icons-vue@1.12.0
  - @maple-design/shared-vue@1.12.0
  - @maple-design/use-vue@1.12.0

## 1.11.0

### Minor Changes

- [#126](https://github.com/sparknest-team/maple-design-mobile/pull/126) [`36b6ffd`](https://github.com/sparknest-team/maple-design-mobile/commit/36b6ffd92ac8d2ad7d7f35e3c76f9929127f3723) Thanks [@sparknest-team](https://github.com/sparknest-team)! - **Breaking Change:** Remove legacy boolean `error` prop and `'error'` validation status across form and field components in favor of semantic `status="danger"`, align component styles, and refresh generated documentation artifacts.

### Patch Changes

- [#128](https://github.com/sparknest-team/maple-design-mobile/pull/128) [`77ad1d3`](https://github.com/sparknest-team/maple-design-mobile/commit/77ad1d3fef728c22cb6e143ecd1a25128f8d2b40) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix ShowcaseOverview practices route, `/vue/` base prefix for markdown links, and duplicate component sidebar groups.
- Updated dependencies []:
  - @maple-design/icons-vue@1.11.0
  - @maple-design/shared-vue@1.11.0
  - @maple-design/use-vue@1.11.0

## 1.10.1

### Patch Changes

- [#110](https://github.com/sparknest-team/maple-design-mobile/pull/110) [`d562677`](https://github.com/sparknest-team/maple-design-mobile/commit/d5626779992be78751242bf6e75a0b198ec1f79b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 重新生成 `public/llms-full.*.txt`，同步 MCP 已上线文案与 `/vue/mcp` 接入地址。
- Updated dependencies []:
  - @maple-design/icons-vue@1.10.1
  - @maple-design/shared-vue@1.10.1
  - @maple-design/use-vue@1.10.1

## 1.10.0

### Minor Changes

- [#121](https://github.com/sparknest-team/maple-design-mobile/pull/121) [`b05b06a`](https://github.com/sparknest-team/maple-design-mobile/commit/b05b06a4b2643d35c3f368fa8f32953eed518870) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Unify `shape` geometry props, Naive UI-style dual-border-overlay collapsing across `Button` / `ButtonGroup` / `SplitButton` / `InputGroup` / `FieldDecorator` / `VerificationCode` / `Tabs` / `Collapse` / `Table` / `Cell` / `NumberKeyboard`, add `variant="outline"` to `Radio` and `Checkbox`, retire legacy brand skin presets, isolate popup draft form status, and upgrade `@sparknest/*-vue` to `^1.16.0`.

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
  - @maple-design/icons-vue@1.10.0
  - @maple-design/shared-vue@1.10.0
  - @maple-design/use-vue@1.10.0

## 1.9.0

### Patch Changes

- [#116](https://github.com/sparknest-team/maple-design-mobile/pull/116) [`100d1fb`](https://github.com/sparknest-team/maple-design-mobile/commit/100d1fb14aea6b123a03396138e530f70c80bc5e) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Migrate Maple Vue documentation site and CLI templates off VuePress to native Vite powered by `@sparknest/ui-doc-preview-vue@1.11.0`.
- Updated dependencies []:
  - @maple-design/icons-vue@1.9.0
  - @maple-design/shared-vue@1.9.0
  - @maple-design/use-vue@1.9.0

## 1.8.6

### Patch Changes

- [#114](https://github.com/sparknest-team/maple-design-mobile/pull/114) [`c420f69`](https://github.com/sparknest-team/maple-design-mobile/commit/c420f691d0070903f5538125fd4e7b0e4caf2ff5) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 补齐 Button 的键盘焦点环。此前 `.mp-button` 基线设置了 `outline: none`，全库没有 `:focus-visible` 规则，`--mp-button-color-focus` 声明后从未被引用，键盘用户 Tab 到按钮时看不到焦点位置。

  新增 `--mp-button-focus-ring-width` / `--mp-button-focus-ring-offset` 两个 token，并补 `:not(&--disabled):not(&--loading):focus-visible` 的 outline 规则，与 PC 端 cedar 保持一致。使用 `:focus-visible` 而非 `:focus`，触屏点按不会出现焦点环。

- Updated dependencies []:
  - @maple-design/icons-vue@1.8.6
  - @maple-design/shared-vue@1.8.6
  - @maple-design/use-vue@1.8.6

## 1.8.5

### Patch Changes

- [#107](https://github.com/sparknest-team/maple-design-mobile/pull/107) [`9faa21f`](https://github.com/sparknest-team/maple-design-mobile/commit/9faa21f52c5f8fb445f807548b819772daa391c9) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 新增文档站部署脚本，使用本地环境文件配置 SSH 和同步目录，并支持预演同步。

- [#109](https://github.com/sparknest-team/maple-design-mobile/pull/109) [`cedcb57`](https://github.com/sparknest-team/maple-design-mobile/commit/cedcb57bac21192f7b694c361d43bbb1bff83071) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 macOS 自带的 openrsync 不支持 `rsync -s`，导致文档部署脚本失败的问题。

- [#106](https://github.com/sparknest-team/maple-design-mobile/pull/106) [`16523be`](https://github.com/sparknest-team/maple-design-mobile/commit/16523be83f4c33ab5aad8bf182536780c5fd67c8) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 根目录的 `pnpm build:doc` 现在固定生成以 `/vue/` 为部署前缀的文档站。

- [#101](https://github.com/sparknest-team/maple-design-mobile/pull/101) [`fdfa71a`](https://github.com/sparknest-team/maple-design-mobile/commit/fdfa71aa3ad1a1b8bc5501b7eed0e117a087fdda) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 为每个 Maple Vue 发布版本生成中英文组件文档与 Vue 示例快照，支持通过官网 MCP（https://maple.show/vue/mcp）按版本查询；业务场景可按工作流检索。

- [#111](https://github.com/sparknest-team/maple-design-mobile/pull/111) [`5046464`](https://github.com/sparknest-team/maple-design-mobile/commit/5046464d820484406e46ed87a10685304985992c) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Remove the SelectValue type export. Use SelectProps['modelValue'] for the selection value type.
- Updated dependencies []:
  - @maple-design/icons-vue@1.8.5
  - @maple-design/shared-vue@1.8.5
  - @maple-design/use-vue@1.8.5

## 1.8.4

### Patch Changes

- [#98](https://github.com/sparknest-team/maple-design-mobile/pull/98) [`1ae67d0`](https://github.com/sparknest-team/maple-design-mobile/commit/1ae67d04c71181fb3b21c4aa557b9a0af26eb0e1) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Show both selected times on the date range footer button in part mode. In endpoint mode, show the active time on the footer button and only the dates in the endpoint headings. When viewing time wheels, the return button shows the corresponding dates.
- Updated dependencies []:
  - @maple-design/icons-vue@1.8.4
  - @maple-design/shared-vue@1.8.4
  - @maple-design/use-vue@1.8.4

## 1.8.3

### Patch Changes

- [#97](https://github.com/sparknest-team/maple-design-mobile/pull/97) [`fab1eb2`](https://github.com/sparknest-team/maple-design-mobile/commit/fab1eb2433695366ae697a27fe28ad5560c359f9) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Use the primary tonal button for switching between date and time selection.

- [#95](https://github.com/sparknest-team/maple-design-mobile/pull/95) [`636bfb0`](https://github.com/sparknest-team/maple-design-mobile/commit/636bfb0b53c80b3ab69c05b41271c4e9c242911d) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Use a shared underlined start/end switch in DateRange and TimeRange endpoint mode. Each button displays the selected value on a smaller second line.

  Show the localized Select time or Select date label beside the view switch icon.

- Updated dependencies []:
  - @maple-design/icons-vue@1.8.3
  - @maple-design/shared-vue@1.8.3
  - @maple-design/use-vue@1.8.3

## 1.8.2

### Patch Changes

- [#94](https://github.com/sparknest-team/maple-design-mobile/pull/94) [`d854d15`](https://github.com/sparknest-team/maple-design-mobile/commit/d854d153435e5adc0cc1ea0d1b22dffca8078eba) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复按需引入 Cascader 时搜索输入框缺少 Input 样式的问题。
- Updated dependencies []:
  - @maple-design/icons-vue@1.8.2
  - @maple-design/shared-vue@1.8.2
  - @maple-design/use-vue@1.8.2

## 1.8.1

### Patch Changes

- [#89](https://github.com/sparknest-team/maple-design-mobile/pull/89) [`00ccb98`](https://github.com/sparknest-team/maple-design-mobile/commit/00ccb9843cf61b190c8214148c506a67376f863b) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Use a shared underlined start/end switch in DateRange and TimeRange endpoint mode. Each button displays the selected value on a smaller second line.

  Paired wheels show both draft times as captions. The active wheel marks the endpoint that Now updates.

- Updated dependencies []:
  - @maple-design/icons-vue@1.8.1
  - @maple-design/shared-vue@1.8.1
  - @maple-design/use-vue@1.8.1

## 1.8.0

### Minor Changes

- [#87](https://github.com/sparknest-team/maple-design-mobile/pull/87) [`3f09ccc`](https://github.com/sparknest-team/maple-design-mobile/commit/3f09cccc38bd2e9d5b736662fd6c7acd62238730) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Align Button, Alert and Message appearances across five variants. Message supports independent loading and overlay controls. This 1.x release removes three previously supported Message values. Migrate variant `solid` to `default`, variant `neutral` to `text`, and status `loading` to the boolean `loading` option. Omitting the Message variant now selects the filled appearance.

### Patch Changes

- Updated dependencies []:
  - @maple-design/icons-vue@1.8.0
  - @maple-design/shared-vue@1.8.0
  - @maple-design/use-vue@1.8.0

## 1.7.0

### Minor Changes

- [#85](https://github.com/sparknest-team/maple-design-mobile/pull/85) [`3770950`](https://github.com/sparknest-team/maple-design-mobile/commit/377095098ce4c00c4f592eb03a5fb76b6a4d4981) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Move native attributes directly onto Input, InputNumber, AutoComplete, Search, Radio and Textarea. Replace the single-input `input-attrs` and `textarea-attrs` objects with direct bindings. FormItem accepts `for` to associate its label with a control.

  For Trigger, Tooltip and Popover, put authored attributes on the trigger element. Use the `reference` slot and `bindReference(attributes)` for a nested trigger or a component that does not forward attributes to its trigger. This replaces the public `reference-attrs` prop and SSR HTML parsing.

  Publish ES2019 JavaScript for ui-vue, shared-vue and use-vue. UI consumers no longer receive the Trigger dependency on parse5 and entities.

  DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.

### Patch Changes

- Updated dependencies [[`3770950`](https://github.com/sparknest-team/maple-design-mobile/commit/377095098ce4c00c4f592eb03a5fb76b6a4d4981)]:
  - @maple-design/shared-vue@1.7.0
  - @maple-design/use-vue@1.7.0
  - @maple-design/icons-vue@1.7.0

## 1.6.0

### Minor Changes

- [`00915e7`](https://github.com/sparknest-team/maple-design-mobile/commit/00915e774c07486735ac2051a07835ade3e60dae) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Add week and quarter selection and endpoint and part grouping for range editors. DateRange now accepts picker options directly instead of dateRangePickerProps. On mobile, pass shortcuts to open presets from the lightning button and remove shortcutsPosition and the DateShortcutsPosition type from existing usage.

### Patch Changes

- Updated dependencies []:
  - @maple-design/icons-vue@1.6.0
  - @maple-design/shared-vue@1.6.0
  - @maple-design/use-vue@1.6.0

## 1.5.2

### Patch Changes

- [#78](https://github.com/sparknest-team/maple-design-mobile/pull/78) [`c690824`](https://github.com/sparknest-team/maple-design-mobile/commit/c6908247336b44598699feedc8b18adcc04ff0ff) Thanks [@sparknest-team](https://github.com/sparknest-team)! - docs: 同步 slider 与 theme-provider 的行为说明段落位置，修复 public-docs-check 文档漂移
- Updated dependencies [[`c690824`](https://github.com/sparknest-team/maple-design-mobile/commit/c6908247336b44598699feedc8b18adcc04ff0ff)]:
  - @maple-design/shared-vue@1.5.2
  - @maple-design/use-vue@1.5.2
  - @maple-design/icons-vue@1.5.2

## 1.5.1

### Patch Changes

- [#76](https://github.com/sparknest-team/maple-design-mobile/pull/76) [`e9fe838`](https://github.com/sparknest-team/maple-design-mobile/commit/e9fe838313dc2abb85285fadf5cc766a6e30131f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复多选面板模式下点击选项触发 `<MpPopup>` 递归更新的问题：`SelectedOptions` 里用于注册 footer 切换按钮的 `watchEffect` 会在每次重跑时先清空再写回同一个函数，与 `EditorPanel` 的重渲染互相触发，直到撞上 Vue 的递归更新上限。改为 `computed` 布尔 + `watch(immediate)`，只在「是否提供切换按钮」真正变化时写入，清理逻辑收敛到 `onBeforeUnmount`。
- Updated dependencies []:
  - @maple-design/icons-vue@1.5.1
  - @maple-design/shared-vue@1.5.1
  - @maple-design/use-vue@1.5.1

## 1.5.0

### Minor Changes

- [#69](https://github.com/sparknest-team/maple-design-mobile/pull/69) [`225c5d2`](https://github.com/sparknest-team/maple-design-mobile/commit/225c5d2bbad28956c850787904f792d0c76ce11a) Thanks [@sparknest-team](https://github.com/sparknest-team)! - date-range 新增「按起止 / 按日期和时间」双模式，form 新增相邻表单项分组分割线，并统一各组件 focus-visible 与 token。

### Patch Changes

- [#75](https://github.com/sparknest-team/maple-design-mobile/pull/75) [`5ca9ad2`](https://github.com/sparknest-team/maple-design-mobile/commit/5ca9ad2e89ddca98d3898b223a05fb41eefde320) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 TypeScript 7 下组件单测全面失败：`@vue/compiler-sfc` 解析 `defineEmits<T>()` 等导入类型时依赖 TypeScript 的 `ts.sys` 作为文件系统回退，而 TypeScript 7 不再提供该 API，导致 `script.fs` 缺失、所有使用导入类型的 SFC 编译报 "No fs option provided to `compileScript`"。现在通过 `@vitejs/plugin-vue` 的 `script.fs` 钩子显式注入 Node 文件系统。

  同时把 `typecheck` 收敛到库源码（新增 `tsconfig.typecheck.json` 排除 `example` 与 `__tests__`），使文档示例的类型债与库 API 契约分开度量，并按 TS7 的双向 v-model 推断修正 `checkbox` 契约类型测试。

- Updated dependencies []:
  - @maple-design/icons-vue@1.5.0
  - @maple-design/shared-vue@1.5.0
  - @maple-design/use-vue@1.5.0

## 1.4.11

### Patch Changes

- [#65](https://github.com/sparknest-team/maple-design-mobile/pull/65) [`2008313`](https://github.com/sparknest-team/maple-design-mobile/commit/2008313ab7bd77365bfd487f2d5f91e7d01a5295) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 发布包不再包含与逐组件产物重复、且无消费方引用的 `es/maple.esm.js` 与 `lib/maple.cjs.js`：构建改用 `@sparknest/ui-build-vue@1.5.0` 的 `bundleFormats` 开关（只保留 `umd`），`umd/maple.js` 与 `es/maple.css` 不受影响。发布包从 22831.6 KiB / 3943 文件降到 19354.8 KiB / 3941 文件，回到 `package:check` 的 20MB 门禁以内。

  同时移除 `pnpm-workspace.yaml` 里针对 `@sparknest/ui-build-vue` 的本地 tarball override —— 该包 1.5.0 已发布到 npm，改用正式版。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.11
  - @maple-design/shared-vue@1.4.11
  - @maple-design/use-vue@1.4.11

## 1.4.10

### Patch Changes

- [#63](https://github.com/sparknest-team/maple-design-mobile/pull/63) [`d8724ee`](https://github.com/sparknest-team/maple-design-mobile/commit/d8724ee77233f52a5a3a6f7b7a729b6db96c592f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 jsdom 31 升级后失效的单元测试：移除往只读 `getComputedStyle()` 结果写 `transform` 的 `mockTranslate`（jsdom 31 按规范改为只读）、对齐 CSS 序列化断言、补齐用例间 DOM 隔离与焦点还原的宏任务同步，并把 VuePress 迁移后失效的路由测试改测真实的 `legacyRoute` 兼容实现。
- Updated dependencies []:
  - @maple-design/icons-vue@1.4.10
  - @maple-design/shared-vue@1.4.10
  - @maple-design/use-vue@1.4.10

## 1.4.9

### Patch Changes

- [#61](https://github.com/sparknest-team/maple-design-mobile/pull/61) [`eb8a82b`](https://github.com/sparknest-team/maple-design-mobile/commit/eb8a82b0894b6f107c9d4a52a361c99d56b679fb) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 文档站迁移到 VuePress 并统一组件库打包流程：

  - 文档站由 maple-cli 自有 SPA 改为 VuePress 构建（`packages/ui/site`），与 Cedar 使用同一套共享构建工具（`@sparknest/vuepress-plugins-vue`）。
  - 移除 CLI 内的 SPA 站点与其 50 万行生成产物，CLI 只保留编译与文档构建职责。
  - 组件运行时、交互测试与文档示例同步更新；`vite-plugins` 的 markdown 处理对齐共享实现。

  发布包内容因此发生变化，十个公开包统一 patch 升级。

- Updated dependencies [[`eb8a82b`](https://github.com/sparknest-team/maple-design-mobile/commit/eb8a82b0894b6f107c9d4a52a361c99d56b679fb)]:
  - @maple-design/icons-vue@1.4.9
  - @maple-design/shared-vue@1.4.9
  - @maple-design/use-vue@1.4.9

## 1.4.8

### Patch Changes

- [#58](https://github.com/sparknest-team/maple-design-mobile/pull/58) [`27dfb59`](https://github.com/sparknest-team/maple-design-mobile/commit/27dfb5904229763ebae25f84a35b6c0166ba2688) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Section 标题默认使用 h4，调整正文间距、状态底色和整段色条圆角。Card 的长标题示例支持点按查看全文。缩小 Tag 各档高度与默认字号。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.8
  - @maple-design/shared-vue@1.4.8
  - @maple-design/use-vue@1.4.8

## 1.4.7

### Patch Changes

- [#46](https://github.com/sparknest-team/maple-design-mobile/pull/46) [`d67dcf3`](https://github.com/sparknest-team/maple-design-mobile/commit/d67dcf3ee425e0971f5ae30958637a14d83884bb) Thanks [@sparknest-team](https://github.com/sparknest-team)! - section: `show-marker` 改为显式默认 `false`，去掉按表单上下文推断

  `Section` 原来在未传 `show-marker` 时，会根据祖先是否存在 `Form` 自行决定是否显示标题色条
  （`props.showMarker ?? !!form`），使同一份调用代码在表单内外视觉不同。现改为
  `default: false`，需要色条时显式传入。`form` 上下文仍用于 `--form` 类名与 inline 布局。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.7
  - @maple-design/shared-vue@1.4.7
  - @maple-design/use-vue@1.4.7

## 1.4.6

### Patch Changes

- [#43](https://github.com/sparknest-team/maple-design-mobile/pull/43) [`f497e87`](https://github.com/sparknest-team/maple-design-mobile/commit/f497e87368cd8d58ead9b31a88f291ef635b5304) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Section 标题默认使用 h4，调整正文间距、状态底色和整段色条圆角。Card 的长标题示例支持点按查看全文。缩小 Tag 各档高度与默认字号。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.6
  - @maple-design/shared-vue@1.4.6
  - @maple-design/use-vue@1.4.6

## 1.4.5

### Patch Changes

- [#41](https://github.com/sparknest-team/maple-design-mobile/pull/41) [`603eb83`](https://github.com/sparknest-team/maple-design-mobile/commit/603eb83c5401663fc9bb3f9594238c1c7b1a520f) Thanks [@sparknest-team](https://github.com/sparknest-team)! - card: 补 `sizes-and-headings` demo 的中英文 locale 文案

  `sizes-and-headings` demo 新增后未在 `card/example/messages.json` 的 `zh-CN` /
  `en-US` 下登记站点标签，导致 `same-source-demos` 门禁报
  `card/sizes-and-headings: missing locale`。文案取文档章节标题原文。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.5
  - @maple-design/shared-vue@1.4.5
  - @maple-design/use-vue@1.4.5

## 1.4.4

### Patch Changes

- [#28](https://github.com/sparknest-team/maple-design-mobile/pull/28) [`878b700`](https://github.com/sparknest-team/maple-design-mobile/commit/878b70027014ea22d5c501ad76ac178eac3cdc79) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 重新生成 `people-select` 示例页：按 design-ui 的分组清单把 `popup-search` 纳入「异步数据」分组，使示例页章节与文档分组一致。

- [#29](https://github.com/sparknest-team/maple-design-mobile/pull/29) [`68fddba`](https://github.com/sparknest-team/maple-design-mobile/commit/68fddba77743c86a2011035ac5e34dafceab9077) Thanks [@sparknest-team](https://github.com/sparknest-team)! - select 的 option 补充 `:hover` 状态，与 cedar select 及本仓 auto-complete 的双选择器写法对齐（此前仅支持 JS 驱动的 `-active`）。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.4
  - @maple-design/shared-vue@1.4.4
  - @maple-design/use-vue@1.4.4

## 1.4.3

### Patch Changes

- [#24](https://github.com/sparknest-team/maple-design-mobile/pull/24) [`485c828`](https://github.com/sparknest-team/maple-design-mobile/commit/485c8288ebbc132f07aa2c47e51a9a5c1b71fa88) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 Popup 和 Dialog 的背景锁滚误拦截内部 Trigger 浮层的触摸滚动。下拉选项可从文字处起手滚动，到达列表边界时背景仍保持锁定。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.3
  - @maple-design/shared-vue@1.4.3
  - @maple-design/use-vue@1.4.3

## 1.4.2

### Patch Changes

- [#20](https://github.com/sparknest-team/maple-design-mobile/pull/20) [`40be872`](https://github.com/sparknest-team/maple-design-mobile/commit/40be872519d8f679e748a4c492d73aa9e9af03ae) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复搜索下拉框在软键盘展开时覆盖输入框的问题，保留面板高度和原有的上下翻转行为。修复 iOS Safari 上首次轻点选项可能无法选中的问题，滑动列表仍可正常滚动。

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.2
  - @maple-design/shared-vue@1.4.2
  - @maple-design/use-vue@1.4.2

## 1.4.1

### Patch Changes

- chore(release): 全仓版本号统一（fixed 组），未变更包同步升版

- Updated dependencies []:
  - @maple-design/icons-vue@1.4.1
  - @maple-design/shared-vue@1.4.1
  - @maple-design/use-vue@1.4.1

## 1.4.0

### Minor Changes

- [#13](https://github.com/sparknest-team/maple-design-mobile/pull/13) [`f1e7d3a`](https://github.com/sparknest-team/maple-design-mobile/commit/f1e7d3afc3f9350f405ff3800b7d10ac7a3a4450) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 构建工具链统一到 Node 26 / pnpm 10，与 Cedar、design-ui 保持同一套运行时：

  - `engines.node` 下限 20 → `>=26.13.1`，`.nvmrc` / `.node-version` / `.npmrc use-node-version` / Volta 全部固定 26.13.1
  - pnpm `9.6.0` → `10.23.0`：`pnpm.overrides` 从 `package.json` 迁到 `pnpm-workspace.yaml`（pnpm 10 不再读 package.json 的 `pnpm` 字段，留着会让 `@sparknest/*` 的 `link:` 覆盖静默失效），CI 的 `pnpm/action-setup` 同步到 10.23.0
  - `pnpm-lock.yaml` 按 pnpm 10 重新归一化：`patchedDependencies` 哈希改为 sha256，peer 后缀改为 pnpm 10 的写法；解析结果与版本号不变

  同时删除 Table 里 19 个从未被任何样式或脚本消费的桌面筛选弹层 token
  （`--mp-table-filters-popup-*` / `-list-*` / `-item-*` / `-text-*` / `-bottom-*`）：
  移动端首版不提供桌面筛选弹层，这些声明连同文档的 CSS 变量表一起移除，避免对外承诺一个不存在的定制入口。
  `--mp-table-empty-image-size` 是真实消费的，保留并补登记到 token 审计白名单。

### Patch Changes

- [#18](https://github.com/sparknest-team/maple-design-mobile/pull/18) [`26a6c2e`](https://github.com/sparknest-team/maple-design-mobile/commit/26a6c2e104a6684242dba3130e4b00373dca27fe) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复 Checkbox 键盘焦点环的跨仓契约回归。

  `feat(ui): refine card, section and table presentation` 把焦点环从 `inset` `box-shadow` 改成只改
  `border-color`，但 `design-ui` 的 `check:choice-themes` / `choice-focus-style-check` 仍按
  Radio 与 Cedar 的环形契约断言（`inset 0 0 0 <focus-width> <content-primary>`），于是
  `pnpm quality` 在审计阶段直接失败。

  现在三处统一：保留 `border-color` 作为额外视觉提示，同时恢复 `inset` 焦点环；
  `forced-colors: active` 下继续用系统色 `Highlight` 描边（不消耗设计 token）。

- [#12](https://github.com/sparknest-team/maple-design-mobile/pull/12) [`7b85843`](https://github.com/sparknest-team/maple-design-mobile/commit/7b858430cc74795bc6c276381f74f44a69bef26a) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 构建链工具升到 vite 8（rolldown），与下游业务项目保持一致：

  - catalog `vite` 6.1.1 → 8.3.8，`@vitejs/plugin-vue` 6.0.11，`@vitejs/plugin-vue-jsx` 5.1.6
  - `vitest` 3.0.6 → 5.1.1，`@vitest/coverage-istanbul` 同步：vitest 3 自带独占的 vite 6，会在同一个 TS
    程序里和 vite 8 的 `Plugin` 类型冲突（`TS2769 No overload matches this call`），必须随工具链一起升
  - `typescript` 5.3.3 → 5.9.3：`@vitejs/plugin-vue@6` 的 `.d.mts` 用了 TS 5.3 解析不了的语法
  - `@types/node` ^22.12.0（vite 8 的 peer 要求 ≥22.12）
  - `less` ^3.13.1 → ^4.4.0，与 cedar 对齐

  随之调整的源码/配置：

  - `packages/cli`、`packages/vite-plugins` 的 `moduleResolution` 改为 `bundler`：vite 8 的 package.json 没有顶层
    `types`，`exports["."]` 只指向 `.js`，`node` 解析不到声明
  - `packages/ui` 的 `types` 补 `node`：vitest 5 的 `globals.d.ts` 不再 reference node 类型，
    `process` / `global` 会报 `TS2591`，导致 `vue-tsc -p tsconfig.declaration.json` 整个类型产物编译失败
  - `vitest.config.ts` 去掉 vitest 5 已删除的 `poolOptions` / `sharedVueDomRealm` 相关写法，
    `--isolate=false` 改由 `maxWorkers: 1` 表达

  文档站构建实测 1610 demo SFC 0 failures、5138 modules。

  ***

  同时修正 `src/themes/dark/table.ts` 里 Table 重构（2026-11-20）遗留的旧 token 名：
  `thead-th-*` / `tbody-td-*` / `tr-hover-background` 等在源码已无定义，声明从未生效，
  并让 design-ui 的 theme-contract 门禁报 `undefined theme override`。

  ***

  同时把三处 demo 断言对齐到「demo 文案单语化 + `example/demos/en-US/` 英文副本」的既有约定
  （此前这些用例仍在用 `Locale.use('en-US')` 切换运行时语言，而对应 demo 已改为固定中文文案）：

  - `carousel/__tests__/autoplay-demo.spec.js` 改为对中英两份 demo 分别断言状态文案
  - `time-range/__tests__/overnight-demo.spec.js` 改为对中英两份 demo 分别断言重置按钮
  - `split-button/__tests__/demo-language.spec.js` 的 appearance lab 改用 `demos/en-US/appearance-lab.vue`
    断言英文文案，中英两份都覆盖

- Updated dependencies [[`7b85843`](https://github.com/sparknest-team/maple-design-mobile/commit/7b858430cc74795bc6c276381f74f44a69bef26a)]:
  - @maple-design/icons-vue@1.3.1

## 1.3.1

### Patch Changes

- [#10](https://github.com/sparknest-team/maple-design-mobile/pull/10) [`1ebd8d7`](https://github.com/sparknest-team/maple-design-mobile/commit/1ebd8d7fcf3bd5c5b1217aaf8ae6c1a49df56da1) Thanks [@sparknest-team](https://github.com/sparknest-team)! - 修复构建工具无法解析 NavMenu 内部模块名导致的打包错误。业务项目无需额外配置 alias，NavMenu 继续支持服务端渲染。

## 1.3.0

### Minor Changes

- [#7](https://github.com/loca-spirit/maple-design-mobile/pull/7) [`9133140`](https://github.com/loca-spirit/maple-design-mobile/commit/9133140e0ff5bb6bdb2a5547e1ede70dc6ddc8d0) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Add the standalone Section layout component with form-aware defaults, automatic imports, and bilingual documentation examples. Replace MpFormSection and Form.Section with MpSection, and rename the section theme variables from --mp-form-section-* to --mp-section-*.

### Patch Changes

- [#7](https://github.com/loca-spirit/maple-design-mobile/pull/7) [`9133140`](https://github.com/loca-spirit/maple-design-mobile/commit/9133140e0ff5bb6bdb2a5547e1ede70dc6ddc8d0) Thanks [@loca-spirit](https://github.com/loca-spirit)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.

- Updated dependencies [[`9133140`](https://github.com/loca-spirit/maple-design-mobile/commit/9133140e0ff5bb6bdb2a5547e1ede70dc6ddc8d0)]:
  - @maple-design/use-vue@1.2.2

## 1.2.0

### Minor Changes

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Release the public packages together at 1.2.0 so applications can install matching versions.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Develop with Vue 3.5.45 while supporting consumers on Vue 3.2.47 and later Vue 3 releases. Preserve compatible component IDs and public declarations, and gate releases on packed runtime and type compatibility checks.

  The minimum supported Vue version is 3.2.47. Consumers on Vue 3.2.0–3.2.46 must update Vue before installing this 1.x release.

### Patch Changes

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix native form label targeting and nested field feedback, Cascader keyboard and search ownership, popup reference motion tracking, and inherited reading direction. Align Checkbox and Radio theme tokens and refresh their documentation.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix BackTop's unresolved stacking token and make Image footer descriptions follow the semantic theme color. Add component stylesheet and built-in theme variable dependency regression coverage.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Preserve component installers when applications tree-shake the aggregate library entry.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Close an open menu branch when another menu is opened from the keyboard.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Preserve inherited safe-area insets inside locally themed popup containers.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Keep standard Textarea fields within the available width on mobile.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix unresolved Timeline style tokens so dots, connecting lines, typography and spacing render correctly.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Preserve source-generated declarations instead of overwriting them with legacy sibling declaration stubs, fixing missing theme types in published packages.

- [#5](https://github.com/sparknest-team/maple-design-mobile/pull/5) [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012) Thanks [@sparknest-team](https://github.com/sparknest-team)! - Fix keyboard listener types in Trigger while preserving Escape handling and listener cleanup across document windows.

- Updated dependencies [[`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012), [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012), [`92e7613`](https://github.com/sparknest-team/maple-design-mobile/commit/92e761339607ceb1cd2365c605d6d9383cf11012)]:
  - @maple-design/use-vue@1.2.0
  - @maple-design/icons-vue@1.2.0
  - @maple-design/shared-vue@1.2.0
