---
---

`@sparknest/*` 四个包全部改用 npm 正式版 1.6.0：删除 `@sparknest/ui-doc-preview-vue` / `vuepress-plugins-vue` 的 `file:vendor` override，清空 `vendor/sparknest/` 候选包。

文档类依赖（`@vuepress/*`、`vuepress`、`vuepress-theme-hope`、`vue-router`）的精确版本号改为 `^` 范围，下限对齐实际安装版本。

改动只涉及开发依赖与 lockfile，不改变发布产物，故为空 changeset。
