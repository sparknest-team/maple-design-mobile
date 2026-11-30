---
'@maple-design/ui-vue': patch
---

修复多选面板模式下点击选项触发 `<MpPopup>` 递归更新的问题：`SelectedOptions` 里用于注册 footer 切换按钮的 `watchEffect` 会在每次重跑时先清空再写回同一个函数，与 `EditorPanel` 的重渲染互相触发，直到撞上 Vue 的递归更新上限。改为 `computed` 布尔 + `watch(immediate)`，只在「是否提供切换按钮」真正变化时写入，清理逻辑收敛到 `onBeforeUnmount`。
