---
'@maple-design/cli-vue': patch
---

修复 `maple-cli compile` 在 ui-build 1.6 下编译声明失败（`api.createSnapshot is not a function`）：`downlevelVueDeclarations` 改为传入 TypeScript 7 的 `API` 实例。
