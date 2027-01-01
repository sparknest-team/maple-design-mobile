# 国际化

Maple 默认使用简体中文（`zh-CN`），采用**组件级默认切片 + 独立语言包子路径按需引入 + 子树/全局双层作用域**的三层国际化架构。按需引入单个组件时，仅携带该组件自身的轻量级 `zh-CN` 默认词条切片，不会夹带整份语言字典或其他未使用的语种。

## 设计机制与作用域选型

根据应用的渲染架构与多语言粒度，可在声明式 `LocaleProvider` 与函数式 `Locale` 全局单例之间选择：

| 使用场景 | 推荐配置方式 | 作用域与继承规则 | SSR 并发安全性 | 按需 Tree Shaking |
| --- | --- | --- | --- | --- |
| **SSR 同构应用（Nuxt 3 / 自定义服务端渲染）** | 根布局包裹 `<mp-locale-provider :locale="..." :messages="...">` | 仅作用于子树，支持多层嵌套覆盖与词条级向上回退 | **安全**（请求级实例天然隔离） | 配合 `/locale/<lang>` 子路径仅打包目标语种 |
| **微前端 / 页面局部多语言面板** | 局部容器包裹 `<mp-locale-provider>` | 优先于父级与全局 `Locale`，不影响页面其余区域 | **安全** | 按需导入使用到的语言包 |
| **纯客户端单页应用（CSR SPA）全局切换** | `Locale.add` + `Locale.use` / `Locale.merge` | 模块级全局单例，驱动所有未包裹局部 Provider 的组件 | **禁止在 SSR 请求内调用** | 按需注册所需语言包 |

## 内置语言包与按需子路径

组件库内置 **6 套完整语言包**。推荐优先从 `@maple-design/ui-vue/locale/<lang>` 单语种子路径按需导入（同时兼容标准 BCP-47 大小写如 `/locale/en-US` 与全小写路径 `/locale/en-us`），也可从 `@maple-design/ui-vue/locale` 具名导入或通过 `Locale.<lang>` 访问：

| 语言名称 | 语言编码（BCP-47） | 按需子路径导入（推荐） | 聚合入口导出 | 阅读方向建议 |
| --- | --- | --- | --- | --- |
| 简体中文 | `zh-CN` | `@maple-design/ui-vue/locale/zh-CN` | `Locale.zhCN` / `zhCN` | `ltr`（默认内置切片，无需额外导入） |
| 英语（美国） | `en-US` | `@maple-design/ui-vue/locale/en-US` | `Locale.enUS` / `enUS` | `ltr` |
| 繁体中文（台湾） | `zh-TW` | `@maple-design/ui-vue/locale/zh-TW` | `Locale.zhTW` / `zhTW` | `ltr` |
| 繁体中文（香港） | `zh-HK` | `@maple-design/ui-vue/locale/zh-HK` | `Locale.zhHK` / `zhHK` | `ltr` |
| 日语 | `ja-JP` | `@maple-design/ui-vue/locale/ja-JP` | `Locale.jaJP` / `jaJP` | `ltr` |
| 波斯语 | `fa-IR` | `@maple-design/ui-vue/locale/fa-IR` | `Locale.faIR` / `faIR` | 建议配合 `dir="rtl"` |

## 子树局部语言配置（推荐）

从 `@maple-design/ui-vue/locale/<lang>` 按需导入目标语言包，将当前语言编码传给 `<mp-locale-provider>` 的 `locale`，并通过 `messages` 提供按语言编码索引的词典映射。每个词条依次按「当前层 `LocaleProvider` -> 最近父级 `LocaleProvider` -> 全局 `Locale` -> 组件默认切片」回退：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import enUS from '@maple-design/ui-vue/locale/en-US'
import jaJP from '@maple-design/ui-vue/locale/ja-JP'
import zhCN from '@maple-design/ui-vue/locale/zh-CN'

const date = ref('2026-04-08')
const locale = ref<'zh-CN' | 'en-US' | 'ja-JP'>('en-US')
const messages = {
  'zh-CN': zhCN,
  'en-US': enUS,
  'ja-JP': jaJP,
}
</script>

<template>
  <mp-locale-provider :locale="locale" :messages="messages">
    <mp-date-picker v-model="date" />
    <mp-pagination :total="86" show-total simple />
    <mp-empty />
  </mp-locale-provider>
</template>
```

> 提示：通过 `Teleport` 挂载到外部的声明式弹层（如 `Popup`、`Dialog`、`ActionSheet`、`Date` 弹出面板）仍继承调用处所在的 `LocaleProvider` 语言与方向作用域；直接通过命令式函数（如 `Dialog.open`、`Message`）创建的独立实例则读取其显式上下文或全局 `Locale`。

## 全局语言注册与动态切换

根入口与 `@maple-design/ui-vue/locale` 导出的 `Locale` 是全局单例，初始仅激活 `zh-CN`。在纯客户端 SPA 中全局切换语言时，先调用 `Locale.add` 注册语言包，再调用 `Locale.use` 激活：

```ts
import { Locale } from '@maple-design/ui-vue/locale'
import enUS from '@maple-design/ui-vue/locale/en-US'
import jaJP from '@maple-design/ui-vue/locale/ja-JP'

// 1. 按需注册语言包
Locale.add('en-US', enUS)
Locale.add('ja-JP', jaJP)

// 2. 切换全局激活语言
Locale.use('en-US')
```

## 自定义文案覆盖与扩展新语种

### 覆盖部分内置文案

- **局部覆盖**：在传给 `<mp-locale-provider :messages="...">` 的映射中仅提供需要覆写的词条（支持 `Partial<Message>`），未覆盖的键会自动向上回退。
- **全局增量覆盖**：使用 `Locale.merge(lang, partial)` 将自定义词条浅合并进指定语言包并激活该语言：

```ts
import { Locale } from '@maple-design/ui-vue/locale'
import enUS from '@maple-design/ui-vue/locale/en-US'

Locale.add('en-US', enUS)
Locale.merge('en-US', {
  dialogTitle: 'Notice',
  emptyDescription: 'No matching records found',
})
```

### 扩展全新语种与日期库联动

接入内置 6 种语言之外的语种（如韩语 `ko-KR`）时，可基于 `Message` 类型契约构造完整或增量语言字典，并同步切换业务侧 `dayjs` 等日期库的 locale：

```ts
import dayjs from 'dayjs'
import 'dayjs/locale/ko'
import { Locale, type Message } from '@maple-design/ui-vue/locale'
import enUS from '@maple-design/ui-vue/locale/en-US'

export const customKoKR: Message = {
  ...enUS,
  emptyDescription: '데이터가 없습니다',
  dialogConfirmButtonText: '확인',
  dialogCancelButtonText: '취소',
}

export function switchAppLocale(nextLocale: 'en-US' | 'ko-KR') {
  Locale.add('en-US', enUS)
  Locale.add('ko-KR', customKoKR)
  Locale.use(nextLocale)
  dayjs.locale(nextLocale === 'ko-KR' ? 'ko' : 'en')
}
```

## 阅读方向（RTL）与服务端渲染（SSR）

### RTL 从右向左排版联动

语言词典（`locale`）与布局阅读方向（`dir`）相互独立——切换语言不会自动篡改 DOM 方向。使用波斯语（`fa-IR`）、阿拉伯语等从右向左语言时，请在 `<mp-locale-provider>` 上显式声明 `dir="rtl"`：

```vue
<script setup lang="ts">
import faIR from '@maple-design/ui-vue/locale/fa-IR'

const messages = { 'fa-IR': faIR }
</script>

<template>
  <mp-locale-provider locale="fa-IR" :messages="messages" dir="rtl">
    <mp-alert closable status="info">چیدمان راست‌به‌چپ فعال است.</mp-alert>
    <mp-pagination :total="50" show-total simple />
  </mp-locale-provider>
</template>
```

### SSR 并发请求隔离规范

`Locale.use` / `Locale.add` / `Locale.merge` 操作的是**模块级全局单例**，同一 Node.js 进程内的并发请求共享该状态。**在 Nuxt 3 或自定义 SSR 服务端渲染中，严禁在请求生命周期内调用 `Locale.use` 实现多语言隔离**，否则会导致并发请求串染与水合不匹配（Hydration Mismatch）。

SSR 场景请始终在应用根布局包裹 `<mp-locale-provider :locale="requestLocale" :messages="requestMessages" :dir="requestDir">`，确保服务端与客户端水合一致。

## 基础示例

### 局部语言对照

点击下方语言按钮可在单个 `LocaleProvider` 子树内实时切换简体中文、英语、繁体中文、日语与波斯语（自动联动 `dir="rtl"`），并可勾选局部覆盖空状态文案，不影响页面其他区域：

```demo
../../locale-provider/example/demos/basic.vue
```

## API

### LocaleProvider Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `locale` | 当前子树激活的语言编码 | `string` | `'zh-CN'` |
| `messages` | 按语言编码索引的语言包映射（支持部分词条覆写并向上回退） | `Record<string, Partial<Message>>` | `-` |
| `dir` | 当前子树及关联弹层的阅读方向；省略时继承外层方向作用域 | `'ltr' \| 'rtl'` | `-` |
| `tag` | 自定义包裹容器元素标签名 | `string` | `'div'` |

### LocaleProvider Slots

| 插槽名 | 说明 | 参数 |
| --- | --- | --- |
| `default` | 子树组件内容 | `-` |

### Locale 全局对象与方法

根入口与 `@maple-design/ui-vue/locale` 导出的 `Locale` 是全局单例（各成员同样支持从 `@maple-design/ui-vue/locale` 具名导入）：

| API | 类型 / 签名 | 说明 |
| --- | --- | --- |
| `Locale.add` | `(lang: string, message: Partial<Message>) => void` | 注册或替换指定语言编码的全局语言包（替换当前激活语言数据后需再次调用 `use` 刷新当前引用） |
| `Locale.use` | `(lang: string) => void` | 切换全局激活语言编码，已挂载组件自动响应更新 |
| `Locale.merge` | `(lang: string, partial: Partial<Message>) => void` | 将部分词条浅合并进指定语言包并切换到该语言 |
| `Locale.t` | `(key: string) => unknown` | 按完整键名读取当前全局激活词典中的条目；缺失时返回 `undefined` |
| `Locale.messages` | `Ref<Record<string, Partial<Message>>>` | 当前全局已注册的语言词典集合 |
| `Locale.currentMessage` | `Ref<Partial<Message>>` | 当前全局激活的语言词典引用 |
| `Locale.useLocale` | `<T = Message>() => LocaleInstance<T>` | 创建互不干扰的独立语言状态实例（注意：与 Cedar 中用于切换全局语言的 `useLocale(lang)` 职责不同） |

## Types

```ts
import {
  Locale,
  LocaleProvider,
  type LocaleProviderInstance,
  type LocaleProviderProps,
} from '@maple-design/ui-vue'

import type { Message } from '@maple-design/ui-vue/locale'
import zhCN from '@maple-design/ui-vue/locale/zh-CN'
import enUS from '@maple-design/ui-vue/locale/en-US'
import zhTW from '@maple-design/ui-vue/locale/zh-TW'
import zhHK from '@maple-design/ui-vue/locale/zh-HK'
import jaJP from '@maple-design/ui-vue/locale/ja-JP'
import faIR from '@maple-design/ui-vue/locale/fa-IR'
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
