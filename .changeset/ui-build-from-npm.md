---
---

把 `@sparknest/ui-build-vue` 的依赖来源从本地 `file:vendor/*.tgz`（1.4.4）切到 npm 发布版 `^1.6.0`，并删除对应 vendor 候选包。

改动只涉及开发依赖与 lockfile，不改变发布产物，故为空 changeset。
