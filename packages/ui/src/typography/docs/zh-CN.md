# 字体排版 Typography

Cedar（PC）提供完整排版工具类（对齐、字阶组合、字号、字族、字重、行高等，前缀 `c-`）。  
Maple（Mobile）**不复制**该工具包：移动端字阶由组件与 `--mp-font-size-*` 等 token 覆盖；需要原子化时可配合 [原子化 CSS](/zh-CN/guide/style/atomic-css/) 的 Uno / TW preset。

两端共用的语义色文字层级仍在 Utilities 内：`mp-content-primary` … `mp-content-decorative`（对应 `--mp-color-text-*`）。

### 相关

- [总览 Utilities](/zh-CN/guide/style/utilities/)
- [原子化 CSS](/zh-CN/guide/style/atomic-css/)
- [Utility 规范](/zh-CN/practices/utility-spec/)

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
