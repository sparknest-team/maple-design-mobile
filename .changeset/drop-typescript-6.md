---
'@maple-design/cli-vue': patch
---

彻底移除 TypeScript 6 适配层：删除 `typescript-js` 别名（`npm:typescript@6.0.3`），11 处调用全部迁移到 TypeScript 7 原生 API。

- `packages/cli`：`site-resolver.ts`、`generateLibraryEntry.ts`、`compileTypes.ts` 及其单测改用 `typescript/sync` 的 `API` 实例与 `typescript/ast` 的 AST 谓词；运行时依赖由 `typescript-js` 改为 `typescript`（catalog，7.1.0-beta）
- `packages/icons`：`scripts/build.mjs` 同步迁移，移除 `typescript-js` 开发依赖
- 8 个质量脚本（`demo-language-policy`、`style-vars-types`、`icon-types`、`demo-sfc-check`、`shared-bundle`、`project-templates`、`cli-bootstrap-types`、`package-boundary-check`）全部迁移，断言一条未删

`pnpm-workspace.yaml` 里给第三方包保留的 `packageExtensions: typescript: 6.0.3` 不动 —— `@vue/compiler-sfc` 与 `vuepress-theme-hope` 依赖 TypeScript 经典 API（`ts.sys`、`resolveModuleName`），而 TS 7 的 npm 包根导出只是版本桩、`API` 实例也没有这些成员，无法替代。
