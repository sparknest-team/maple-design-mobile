# 结果

用于向用户展示结果。

## 基础示例

### 基本使用

Next status 循环六种本地结果状态并更新标题/图形，Reset status 恢复 info；按钮不发请求或导航。Result 只展示传入的 status，不根据标题文字推断成功/失败。

```demo
../example/demos/basic-usage.vue
```

## 内容与展示

### 状态

结果状态支持 `info`、`success`、`warning`、`danger`、`question`、`empty`、`403`、`404` 和 `500`。内置图形的入场动画受 `animation` 和系统减少动态效果设置控制。自定义 `icon` 插槽替代内置图形，插槽收到归一化的 `size`，其大小和动画由插槽内容控制。

```demo
../example/demos/type.vue
```

## API

### Result Props

| 参数            | 说明                                                              | 类型       | 默认值       |
|---------------|-----------------------------------------------------------------|----------|-----------|
| `status` | info / success / warning / danger / question / empty / 403 / 404 / 500 | _ResultStatus_<br>`'success' \| 'empty' \| 'info' \| 'warning' \| 'danger' \| 'question' \| '403' \| '404' \| '500'` | `info` |
| `title`       | 标题                                                              | _string_ | `-`       |
| `subtitle` | 描述                                                              | _string_ | `-`       |
| `image-size`  | 图片尺寸                                                            | _string \| number_   | `-`  |
| `animation`   | 是否开启状态图形动画                                  | _boolean_ | `true`    |

### Result Slots

| 插槽名                | 说明      | 参数 |
|--------------------|---------| ---- |
| `icon`             | 自定义状态图形 | `{ size?: string }` |
| `title`            | 自定义标题   | `-`  |
| `subtitle`      | 自定义描述   | `-`  |
| `extra`            | 自定义操作区 | `-` |
| `default`          | 附加结果详情 | `-` |

## Types

```ts
import { Result, type ResultProps, type ResultInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-result-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-result-border-radius` | `3px` | `border-radius` |
| `--mp-result-content-margin` | `20px 0 0` | `margin` |
| `--mp-result-danger-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-danger) 30%, transparent)` | `border-color` |
| `--mp-result-danger-color` | `var(--mp-sys-color-content-danger)` | `fill` |
| `--mp-result-empty-border-color` | `color-mix(in srgb, var(--mp-sys-color-content-tertiary) 24%, transparent)` | `border-color` |
| `--mp-result-empty-color` | `var(--mp-sys-color-content-tertiary)` | `fill` |
| `--mp-result-extra-margin` | `20px 0 0` | `margin` |
| `--mp-result-image-size` | `80px` | `border`, `height`, `width` |
| `--mp-result-info-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-info) 30%, transparent)` | `border-color` |
| `--mp-result-info-color` | `var(--mp-sys-color-content-info)` | `fill` |
| `--mp-result-padding` | `24px` | `padding` |
| `--mp-result-question-border-color` | `color-mix(in srgb, var(--mp-sys-color-content-secondary) 24%, transparent)` | `border-color` |
| `--mp-result-question-color` | `var(--mp-sys-color-content-secondary)` | `fill` |
| `--mp-result-subtitle-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-result-subtitle-font-size` | `14px` | `font-size` |
| `--mp-result-subtitle-line-height` | `1.6` | `line-height` |
| `--mp-result-subtitle-margin` | `10px 0 0` | `margin` |
| `--mp-result-success-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-success) 30%, transparent)` | `border-color` |
| `--mp-result-success-color` | `var(--mp-sys-color-content-success)` | `fill` |
| `--mp-result-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-result-title-font-size` | `32px` | `font-size` |
| `--mp-result-title-font-weight` | `500` | `font-weight` |
| `--mp-result-title-margin` | `15px 0 0` | `margin` |
| `--mp-result-warning-border-color` | `color-mix(in srgb, var(--mp-sys-color-status-warning) 30%, transparent)` | `border-color` |
| `--mp-result-warning-color` | `var(--mp-sys-color-content-warning)` | `fill` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-result-background-color: var(--mp-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
