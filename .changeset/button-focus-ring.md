---
'@maple-design/ui-vue': patch
---

补齐 Button 的键盘焦点环。此前 `.mp-button` 基线设置了 `outline: none`，全库没有 `:focus-visible` 规则，`--mp-button-focus-color` 声明后从未被引用，键盘用户 Tab 到按钮时看不到焦点位置。

新增 `--mp-button-focus-ring-width` / `--mp-button-focus-ring-offset` 两个 token，并补 `:not(&--disabled):not(&--loading):focus-visible` 的 outline 规则，与 PC 端 cedar 保持一致。使用 `:focus-visible` 而非 `:focus`，触屏点按不会出现焦点环。
