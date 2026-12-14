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

declare module '@config' {
  export interface MapleHeaderThemeOption {
    value: string
    'zh-CN': string
    'en-US': string
    [locale: string]: string
  }

  export interface MapleSiteRuntimeConfig {
    title: string
    logo: string
    defaultLightTheme: string
    pc: {
      header: {
        github: string
        themes: MapleHeaderThemeOption[]
      }
      indexPage: Record<string, any>
    }
  }

  const config: MapleSiteRuntimeConfig
  export default config
}

declare module '@maple-foundation' {}

declare module '@vue/compiler-sfc/dist/compiler-sfc.esm-browser.js' {
  const compilerSfc: Record<string, unknown>
  export default compilerSfc
}

interface MapleSiteLocaleConfig {
  navbar: Array<{ text: string; link: string; activeMatch?: string }>
  sidebar: Record<string, Array<{ text: string; children: Array<{ text: string; link: string }> }>>
}

declare const __MAPLE_SITE__: {
  title: string
  logo: string
  repository: string
  locales: Record<'zh-CN' | 'en-US', MapleSiteLocaleConfig>
}
