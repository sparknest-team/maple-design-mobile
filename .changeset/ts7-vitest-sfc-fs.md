---
'@maple-design/cli-vue': patch
'@maple-design/ui-vue': patch
---

修复 TypeScript 7 下组件单测全面失败：`@vue/compiler-sfc` 解析 `defineEmits<T>()` 等导入类型时依赖 TypeScript 的 `ts.sys` 作为文件系统回退，而 TypeScript 7 不再提供该 API，导致 `script.fs` 缺失、所有使用导入类型的 SFC 编译报 "No fs option provided to `compileScript`"。现在通过 `@vitejs/plugin-vue` 的 `script.fs` 钩子显式注入 Node 文件系统。

同时把 `typecheck` 收敛到库源码（新增 `tsconfig.typecheck.json` 排除 `example` 与 `__tests__`），使文档示例的类型债与库 API 契约分开度量，并按 TS7 的双向 v-model 推断修正 `checkbox` 契约类型测试。
