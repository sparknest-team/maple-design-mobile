# Space 间隔

在相邻子项之间设置间距，可按行或列排列。

## 基础示例

### 基本使用

```demo
../example/demos/base-use.vue
```

## 外观与状态

### 间隙

给所有子项设置相同间距，用 `:size="12"`。要分开设置行、列间距，用 `:size="[8, 24]"`；切换排列方向后仍是行距 8px、列距 24px。

```demo
../example/demos/space.vue
```

### xs / sm / md / lg / xl

五档预设的默认行距 × 列距（px）为 xs 4×4、sm 8×6、md 12×8、lg 16×12、xl 24×16。

```demo
../example/demos/demo-8.vue
```

## 布局与排列

### 垂直

```demo
../example/demos/vertical.vue
```

### 主轴对齐方案对比

继承最近的 `dir="ltr|rtl"`。`direction="row"` 沿阅读顺序排列，`column` 保持从上到下；justify/align 的 flex-start、flex-end 跟随对应 flex 轴。`size=[rowGap,columnGap]` 始终分别表示行间距、列间距，不因 RTL 交换。换行与 split 插槽沿内容顺序排列，方向切换不反转数据或重建有稳定 key 的子节点。

比较靠右、居中和两端分布；保持相同内容数量时观察剩余空间如何分配。

```demo
../example/demos/alignment-comparison.vue
```

### 显式换行

```demo
../example/demos/wrap.vue
```

### 环绕

```demo
../example/demos/around.vue
```

### 布局与对齐

```demo
../example/demos/layout-lab.vue
```

## 交互与控制

### 动态布局

切换方向、列间距和换行，添加/删除子项；行间距固定8px，列间距在8px/24px间切换。方向不会交换两个gap的几何轴含义。窄容器内未换行时可横向滚动。

```demo
../example/demos/interactive-layout.vue
```

## 分隔与换行

### 分隔换行与内容状态

输入草稿后切换换行、方向或顺序。分隔符跟随前一项，可出现在行尾，不会独占一行。

```demo
../example/demos/split-wrapping.vue
```

## API

### Space Props

| 参数          | 说明                                                                                                  | 类型                                                       | 默认值        |
|-------------|-----------------------------------------------------------------------------------------------------|----------------------------------------------------------|------------|
| `direction` | 子项按行或列排列 | _string_                                                 | `row`      |
| `justify`   | 主轴排列方式 可选值为 `flex-start` `flex-end` `center` `space-around` `space-between` `space-evenly`           | _string_                                                 | `flex-start` |
| `align`     | 交叉轴排列方式 可选值为 `stretch` `center` `flex-start` `flex-end` `baseline`，未传时根据 `direction` 推断（`row` → `center`，`column` → `stretch`） | _string_                                                 | `-`        |
| `size`      | 间距预设、长度或 `[行距, 列距]`。数字按 px 计算；数组中的值为长度。 | _string \| number \| [string \| number, string \| number]_ | `md`       |
| `wrap`      | 空间不足时换行 | _boolean_                                                | `false`     |
| `block`     | 撑满可用宽度。设为 false 时使用行内布局。 | _boolean_                                                | `true`     |

### Space Slots

| 插槽名       | 说明       | 参数  |
|-----------|----------|-----|
| `default` | Space 内容 | `-` |
| `split`   | 分隔符     | `-` |

## Types

```ts
import { Space, type SpaceProps, type SpaceInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-space-size-lg-column-gap` | `var(--mp-sys-space-5)` | 组件样式 |
| `--mp-space-size-lg-row-gap` | `var(--mp-sys-space-6)` | 组件样式 |
| `--mp-space-size-md-column-gap` | `var(--mp-sys-space-4)` | 组件样式 |
| `--mp-space-size-md-row-gap` | `var(--mp-sys-space-5)` | 组件样式 |
| `--mp-space-size-sm-column-gap` | `var(--mp-sys-space-3)` | 组件样式 |
| `--mp-space-size-sm-row-gap` | `var(--mp-sys-space-4)` | 组件样式 |
| `--mp-space-size-xl-column-gap` | `var(--mp-sys-space-6)` | 组件样式 |
| `--mp-space-size-xl-row-gap` | `var(--mp-sys-space-8)` | 组件样式 |
| `--mp-space-size-xs-column-gap` | `var(--mp-sys-space-2)` | 组件样式 |
| `--mp-space-size-xs-row-gap` | `var(--mp-sys-space-2)` | 组件样式 |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-space-size-lg-column-gap: var(--mp-sys-space-5);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。Teleport 后，普通 CSS 变量按实际挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
