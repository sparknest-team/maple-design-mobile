# 常用写法

日常 `mp-*` 原子类名分类速查。UnoCSS / Tailwind 预设安装与主题变量映射见 [原子化配置](/zh-CN/guide/style/atomic-css/)。

- **统一前缀**：类名一律带 `mp-` 前缀，不提供无前缀别名
- **像素刻度**：数值间距与宽高遵循 `1 = 1px`，如 `mp-p-8` 为 `8px`、`mp-h-40` 为 `40px`
- **交互状态**：状态变体写在前面，如 `hover:mp-opacity-80`、`focus:mp-border-primary`
- **响应式断点**：断点本身不加 `mp-`，如 `sm:mp-flex`、`md:mp-p-24`
- **静态扫描**：请勿编写 `` `mp-bg-${status}` `` 动态拼接；UnoCSS 与 Tailwind 只扫描源码中完整出现的字面量类名

UnoCSS 与 Tailwind **类名完全相同**，项目中二选一配置即可。

### 布局 Layout

| 类型 | 常用类 |
| --- | --- |
| 显示 | `mp-block` `mp-inline-block` `mp-inline-flex` `mp-flex` `mp-grid` `mp-hidden` |
| Flex 方向 | `mp-flex-row` `mp-flex-col` `mp-flex-wrap` |
| 主轴对齐 | `mp-justify-start` `mp-justify-center` `mp-justify-between` `mp-justify-end` |
| 交叉轴对齐 | `mp-items-start` `mp-items-center` `mp-items-stretch` `mp-items-end` |
| 伸缩比例 | `mp-flex-1` `mp-flex-none` `mp-shrink-0` `mp-grow` |
| Grid 网格 | `mp-grid-cols-2` `mp-grid-cols-3` `mp-grid-cols-4` `mp-col-span-2` |

```html
<!-- playground-ignore -->
<div class="mp-flex mp-items-center mp-justify-between mp-gap-8">
  <span>左侧标题</span>
  <span>右侧操作</span>
</div>
```

### 定位 Position

| 类型 | 常用类 |
| --- | --- |
| 定位模式 | `mp-relative` `mp-absolute` `mp-fixed` `mp-sticky` `mp-static` |
| 四边偏移 | `mp-inset-0` `mp-top-0` `mp-right-0` `mp-bottom-0` `mp-left-0` |
| 层叠顺序 | `mp-z-0` `mp-z-10` `mp-z-20` `mp-z-50` |

`inset` / `top` 等偏移数值同样遵循像素刻度：`mp-top-8` 为 `8px`。

### 间距 Spacing

| 类型 | 常用类 |
| --- | --- |
| `margin` | `mp-m-0` `mp-m-16` `mp-mt-8` `mp-mx-16` `mp-my-8` `mp-m-auto` `mp-ml-auto` |
| `padding` | `mp-p-16` `mp-px-12` `mp-py-8` `mp-pt-24` |
| `gap` | `mp-gap-8` `mp-gap-12` `mp-gap-x-16` `mp-gap-y-12` |

方向缩写：`t` 上 / `r` 右 / `b` 下 / `l` 左 / `x` 左右 / `y` 上下。

### 尺寸 Size

| 类型 | 常用类 |
| --- | --- |
| 像素宽高 | `mp-w-40` `mp-h-40` `mp-w-full` `mp-h-full` `mp-w-auto` `mp-h-auto` |
| 百分比分数 | `mp-w-1/2` `mp-w-1/3` `mp-h-1/2` |
| 视口尺寸 | `mp-w-screen` `mp-h-screen` `mp-min-h-screen` |
| 尺寸约束 | `mp-min-w-0` `mp-max-w-md` `mp-min-h-0` `mp-max-h-full` |

注意 `mp-h-10` 是 **`10px`** 而非 `10%`；百分比请使用 `mp-h-full` 或 `mp-h-1/2`。

### 溢出 Overflow

| 类型 | 常用类 |
| --- | --- |
| `overflow` | `mp-overflow-hidden` `mp-overflow-auto` `mp-overflow-scroll` `mp-overflow-visible` |
| 单轴溢出 | `mp-overflow-x-auto` `mp-overflow-y-auto` `mp-overflow-x-hidden` |
| 单行省略 | `mp-truncate`（弹性子项内需搭配 `mp-min-w-0` 防止撑破容器） |
| 多行省略 | `mp-line-clamp-1` `mp-line-clamp-2` `mp-line-clamp-3` |

```html
<!-- playground-ignore -->
<div class="mp-flex mp-items-center mp-justify-between mp-gap-12">
  <span class="mp-min-w-0 mp-flex-1 mp-truncate">很长很长会自动单行省略而不挤压右侧状态的标题文本</span>
  <span class="mp-shrink-0">进行中</span>
</div>
```

### 排版 Typography

| 类型 | 常用类 |
| --- | --- |
| 文本对齐 | `mp-text-left` `mp-text-center` `mp-text-right` |
| 主题字号 | `mp-text-xs` `mp-text-sm` `mp-text-md` `mp-text-lg` |
| 字重 | `mp-font-normal` `mp-font-medium` `mp-font-semibold` `mp-font-bold` |
| 行高 | `mp-leading-none` `mp-leading-tight` `mp-leading-normal` |
| 空白折叠 | `mp-whitespace-nowrap` `mp-whitespace-pre-wrap` |
| 换行控制 | `mp-break-words` `mp-break-all` |

请勿与内置语义工具类的文字前景类（`mp-content-primary` … `mp-content-decorative`）混淆。

### 颜色 Color

主题色原子类只修改对应属性；设置边框颜色时需与边框宽度和线型类一起使用。

| 用途 | 常用类 |
| --- | --- |
| 背景色 | `mp-bg-body` `mp-bg-surface` `mp-bg-surface-raised` `mp-bg-surface-muted` `mp-bg-primary` `mp-bg-success` `mp-bg-warning` `mp-bg-danger` `mp-bg-info` `mp-bg-disabled` |
| 文字色 | `mp-text-primary` `mp-text-success` `mp-text-white` |
| 边框色 | `mp-border-primary` `mp-border-danger` |

内置语义层级色（`mp-content-primary`、`mp-fill-subtle`、`mp-border-default`、`mp-surface-page`）见 [颜色工具类](/zh-CN/guide/style/color/)；原始色阶变量见 [色板](/zh-CN/guide/style/palette/)。

```html
<!-- playground-ignore -->
<div class="mp-border mp-border-solid mp-border-primary">primary border</div>
<mp-button class="mp-bg-primary mp-text-white hover:mp-opacity-80">保存</mp-button>
```

### 边框 Border

| 类型 | 常用类 |
| --- | --- |
| 宽度 | `mp-border` `mp-border-0` `mp-border-2` `mp-border-t` `mp-border-b` |
| 线型 | `mp-border-solid` `mp-border-dashed` `mp-border-none` |

### 圆角 Rounded

| 常用类 | 说明 |
| --- | --- |
| `mp-rounded-none` `mp-rounded-sm` `mp-rounded-md` `mp-rounded-lg` `mp-rounded-xl` `mp-rounded-full` | 标准圆角档位（`sm / md / lg` 映射 `--mp-sys-radius-*`） |
| `mp-rounded-pill` `mp-rounded-card` `mp-rounded-control` `mp-rounded-popup` | 设计系统语义圆角档位 |
| `mp-rounded-t-md` `mp-rounded-l-lg` | 单侧圆角 |

### 状态与断点 Variants

| 类型 | 写法 |
| --- | --- |
| 交互状态 | `hover:mp-opacity-80` `focus:mp-border-primary` `active:mp-opacity-70` `disabled:mp-opacity-40` |
| 响应式断点 | `sm:mp-flex` `md:mp-p-24` `lg:mp-grid-cols-3` `xl:mp-max-w-screen` |

断点宽度：`sm` 768px / `md` 992px / `lg` 1200px / `xl` 1920px。

### 其他能力索引

| 能力 | 查阅章节 |
| --- | --- |
| 海拔阴影 | [阴影与层级](/zh-CN/guide/style/)（Preset 默认屏蔽 `mp-shadow-*`） |
| 语义颜色层级 | [颜色工具类](/zh-CN/guide/style/color/) |
| 1–10 色阶变量 | [色板](/zh-CN/guide/style/palette/) |
| 构建器安装与配置 | [原子化配置](/zh-CN/guide/style/atomic-css/) |

## 基础示例

### 基础用法

```demo
../example/basic.vue
```
