---
---

`@sparknest/*` 依赖下限由 `^1.6.0` 提升到 `^1.6.1`。1.6.1 的唯一实质变化是 `@sparknest/vuepress-plugins-vue` 把 `@vuepress/core`、`vuepress`、`vue-router`、`vue`、`prismjs` 的依赖与 peer 由精确号放宽为 `^` 范围。

只涉及开发依赖与 lockfile，不改变发布产物，故为空 changeset。
