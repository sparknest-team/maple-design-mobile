---
'@maple-design/cli-vue': patch
---

修复 `maple-cli compile` 在 ui-build 1.6 下编译声明失败（`api.createSnapshot is not a function`）：`downlevelVueDeclarations` 改为传入 TypeScript 7 的 `API` 实例，不再传 `typescript-js`（TS 6）的默认导出。`tsc` 编译仍走 TS 6。
