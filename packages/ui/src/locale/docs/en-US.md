# Locale

Maple defaults to Simplified Chinese (`zh-CN`) and uses a **three-layer internationalization architecture**: modular per-component `zh-CN` fallback slices, tree-shakeable per-locale subpath exports, and dual subtree/global scoping. Importing individual components on demand bundles only that component's own lightweight `zh-CN` slice—never the full locale barrel or unused language packs.

## Architecture and Scope Selection

Choose between declarative subtree scoping (`LocaleProvider`) and functional global singleton switching (`Locale`) based on your rendering architecture:

| Scenario | Recommended Approach | Scope and Inheritance | SSR Concurrency Safety | Tree-Shaking Behavior |
| --- | --- | --- | --- | --- |
| **SSR / Isomorphic Apps (Nuxt 3 or custom SSR)** | Wrap root layout with `<mp-locale-provider :locale="..." :messages="...">` | Scoped to wrapped subtree; supports nested overrides and per-key parent fallback | **Safe** (isolated per request) | Import from `/locale/<lang>` to bundle only required locales |
| **Micro-frontends / Multi-locale Subtrees** | Wrap target container with `<mp-locale-provider>` | Overrides global `Locale` and outer providers without mutating sibling subtrees | **Safe** | Bundles only imported language packs |
| **Client-only SPA Global Switching** | `Locale.add` + `Locale.use` / `Locale.merge` | Module-level singleton shared by components without a local provider | **Do not call inside SSR requests** | Registers only explicitly imported packs |

## Built-in Language Packs and On-demand Subpaths

Maple ships **6 complete built-in language packs**. Prefer importing individual packs from `@maple-design/ui-vue/locale/<lang>` (both standard BCP-47 casing like `/locale/en-US` and lowercase `/locale/en-us` are supported) so unused locales are completely excluded from production bundles:

| Language | Code (BCP-47) | On-demand Subpath (Recommended) | Barrel Export | Direction Recommendation |
| --- | --- | --- | --- | --- |
| Simplified Chinese | `zh-CN` | `@maple-design/ui-vue/locale/zh-CN` | `Locale.zhCN` / `zhCN` | `ltr` (active by default via component slices) |
| English (US) | `en-US` | `@maple-design/ui-vue/locale/en-US` | `Locale.enUS` / `enUS` | `ltr` |
| Traditional Chinese (Taiwan) | `zh-TW` | `@maple-design/ui-vue/locale/zh-TW` | `Locale.zhTW` / `zhTW` | `ltr` |
| Traditional Chinese (Hong Kong) | `zh-HK` | `@maple-design/ui-vue/locale/zh-HK` | `Locale.zhHK` / `zhHK` | `ltr` |
| Japanese | `ja-JP` | `@maple-design/ui-vue/locale/ja-JP` | `Locale.jaJP` / `jaJP` | `ltr` |
| Persian (Farsi) | `fa-IR` | `@maple-design/ui-vue/locale/fa-IR` | `Locale.faIR` / `faIR` | Pair with `dir="rtl"` |

## Subtree Scoped Configuration (Recommended)

Import your required language packs on demand from `@maple-design/ui-vue/locale/<lang>`, pass the active locale code to `<mp-locale-provider :locale="...">`, and provide the locale dictionary map via `:messages`. Each message key resolves in order: current `LocaleProvider` -> nearest ancestor `LocaleProvider` -> global `Locale` -> component default slice:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import enUS from '@maple-design/ui-vue/locale/en-US'
import jaJP from '@maple-design/ui-vue/locale/ja-JP'
import zhCN from '@maple-design/ui-vue/locale/zh-CN'

const date = ref('2026-04-08')
const locale = ref<'en-US' | 'zh-CN' | 'ja-JP'>('en-US')
const messages = {
  'en-US': enUS,
  'zh-CN': zhCN,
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

> Tip: Declarative overlays mounted outside via `Teleport` (such as `Popup`, `Dialog`, `ActionSheet`, and `Date` popups) preserve Vue's dependency-injection scope and inherit `locale` and `dir` from their originating `LocaleProvider`. Imperative service calls creating standalone app instances (such as `Dialog.open` or `Message`) use their explicit context option or fall back to the global `Locale`.

## Global Registration and Dynamic Switching

`Locale` exported from the package root and `@maple-design/ui-vue/locale` is a global singleton with `zh-CN` active initially. To switch the global default locale in a client-side SPA, register target packs with `Locale.add` first and activate one with `Locale.use`:

```ts
import { Locale } from '@maple-design/ui-vue/locale'
import enUS from '@maple-design/ui-vue/locale/en-US'
import jaJP from '@maple-design/ui-vue/locale/ja-JP'

// 1. Register language packs on demand
Locale.add('en-US', enUS)
Locale.add('ja-JP', jaJP)

// 2. Switch the global active locale
Locale.use('en-US')
```

## Customizing Messages and Extending Locales

### Overriding Built-in Messages

- **Scoped partial override**: Pass a `Partial<Message>` object in `<mp-locale-provider :messages="...">`; unspecified keys fall back automatically through parent providers and global defaults.
- **Global shallow merge**: Call `Locale.merge(lang, partial)` to shallow-merge custom entries into a registered locale and activate it:

```ts
import { Locale } from '@maple-design/ui-vue/locale'
import enUS from '@maple-design/ui-vue/locale/en-US'

Locale.add('en-US', enUS)
Locale.merge('en-US', {
  dialogTitle: 'Notice',
  emptyDescription: 'No matching records found',
})
```

### Adding New Locales and Date Library Sync

To add a language beyond the 6 built-in packs (such as Korean `ko-KR`), type your dictionary against `Message` and synchronize your date formatting library (such as `dayjs`) alongside UI locale updates:

```ts
import dayjs from 'dayjs'
import 'dayjs/locale/ko'
import { Locale, type Message } from '@maple-design/ui-vue/locale'
import enUS from '@maple-design/ui-vue/locale/en-US'

export const customKoKR: Message = {
  ...enUS,
  emptyDescription: 'No records available',
  dialogConfirmButtonText: 'Confirm',
  dialogCancelButtonText: 'Cancel',
}

export function switchAppLocale(nextLocale: 'en-US' | 'ko-KR') {
  Locale.add('en-US', enUS)
  Locale.add('ko-KR', customKoKR)
  Locale.use(nextLocale)
  dayjs.locale(nextLocale === 'ko-KR' ? 'ko' : 'en')
}
```

## Reading Direction (RTL) and Server-Side Rendering (SSR)

### RTL Reading Direction Integration

Message dictionaries (`locale`) and layout reading direction (`dir`) are decoupled—switching locales never mutates DOM direction implicitly. Pair right-to-left languages such as Persian (`fa-IR`) or Arabic with `dir="rtl"` on `<mp-locale-provider>`:

```vue
<script setup lang="ts">
import faIR from '@maple-design/ui-vue/locale/fa-IR'

const messages = { 'fa-IR': faIR }
</script>

<template>
  <mp-locale-provider locale="fa-IR" :messages="messages" dir="rtl">
    <mp-alert closable status="info">Right-to-left layout scope is active.</mp-alert>
    <mp-pagination :total="50" show-total simple />
  </mp-locale-provider>
</template>
```

### SSR Request Isolation

`Locale.use`, `Locale.add`, and `Locale.merge` mutate a **module-level singleton** shared across concurrent requests in the same Node.js process. **Never call `Locale.use` inside an SSR request handler** (such as Nuxt 3 route middleware or server render hooks), as concurrent requests will overwrite one another and cause client hydration mismatches.

In SSR applications, always wrap the root layout with `<mp-locale-provider :locale="requestLocale" :messages="requestMessages" :dir="requestDir">` and pass identical props during client hydration.

## Basic examples

### Local language comparison

Use the buttons below to switch between English, Simplified Chinese, Traditional Chinese, Japanese, and Persian (automatically paired with `dir="rtl"`), or toggle the custom empty-state override within an isolated `LocaleProvider` subtree:

```demo
../../locale-provider/example/demos/basic.en-US.vue
```

## API

### LocaleProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `locale` | Active locale code for the wrapped subtree | `string` | `'zh-CN'` |
| `messages` | Language packs keyed by locale code (supports partial overrides with automatic fallback) | `Record<string, Partial<Message>>` | `-` |
| `dir` | Reading direction for the subtree and its teleported overlays; inherits outer direction scope when omitted | `'ltr' \| 'rtl'` | `-` |
| `tag` | Custom wrapper element tag name | `string` | `'div'` |

### LocaleProvider Slots

| Slot | Description | Prop |
| --- | --- | --- |
| `default` | Wrapped subtree content | `-` |

### Locale Singleton and Methods

`Locale` exported from the package root and `@maple-design/ui-vue/locale` is a global singleton (its members can also be imported by name from `@maple-design/ui-vue/locale`):

| API | Type / Signature | Description |
| --- | --- | --- |
| `Locale.add` | `(lang: string, message: Partial<Message>) => void` | Registers or replaces a global language pack (call `use` again if replacing the currently active locale object) |
| `Locale.use` | `(lang: string) => void` | Activates a registered global locale code and updates mounted consumers reactively |
| `Locale.merge` | `(lang: string, partial: Partial<Message>) => void` | Shallow-merges entries into the target locale and activates it |
| `Locale.t` | `(key: string) => unknown` | Looks up a complete message key in the active global pack; returns `undefined` when absent |
| `Locale.messages` | `Ref<Record<string, Partial<Message>>>` | Reactive map of all registered global language packs |
| `Locale.currentMessage` | `Ref<Partial<Message>>` | Reactive reference to the active global language dictionary |
| `Locale.useLocale` | `<T = Message>() => LocaleInstance<T>` | Creates an isolated local locale store instance (distinct from Cedar's global `useLocale(lang)` switcher) |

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

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
