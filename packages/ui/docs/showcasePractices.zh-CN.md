# 移动端业务场景与最佳实践

面向现场运维、移动审批、仓配作业与日常管理的 **11 类高频移动端页面范式**，与桌面端 Cedar 保持业务分类一致，交互全部基于 Maple 触控原生组件实现。

```demo
./practices-examples/overview.vue
```

## 移动端核心设计准则

1. **用触控组件替代桌面布局**：列表刷新用 `PullRefresh`，快捷行操作用 `SwipeCell` 左滑，上下文筛选与处置用底部 `Popup` / `ActionSheet`，高频创建入口用 `Fab`，层级选择用 `Cascader` / `Picker` 替代左侧树。
2. **单列高可读与拇指热区**：移动端严禁照搬多列宽表与密集内联表单，资料展示按 `Section` + `Cell` 纵向分组，主操作下沉至底部并配合 `SafeArea` 留白。
3. **现场作业能力闭环**：结合 `Upload`（现场拍照凭证）、`Signature`（巡检交接手写签字）、`PeopleSelect`（指派转办）与快捷扫码录入，贴合真实一线移动工作流。
