declare module 'virtual:docs-site' {
  import type { Component } from 'vue'
  import type { DocsPageMeta } from '@sparknest/ui-doc-preview-vue'
  export const pages: DocsPageMeta[]
  export const searchIndexUrl: string
  export const loaders: Record<string, () => Promise<{ default: Component }>>
}

declare module 'virtual:docs-iframes' {
  import type { Component } from 'vue'
  export const iframeLoaders: Record<string, () => Promise<{ default: Component }>>
}

interface MapleSiteLocaleConfig {
  navbar: Array<{ text: string; link: string; activeMatch?: string }>
  sidebar: Record<string, Array<{ text: string; children: Array<{ text: string; link: string }> }>>
}

declare const __MAPLE_SITE__: {
  title: string
  logo: string
  locales: Record<'zh-CN' | 'en-US', MapleSiteLocaleConfig>
}
