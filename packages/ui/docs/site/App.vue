<script setup lang="ts">
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  DemoIframeView,
  DocsShell,
  MobilePreview,
  provideDocsContext,
  useDocsDirection,
} from '@sparknest/ui-doc-preview-vue'
import {
  currentStyleVars,
  currentTheme,
  currentThemePreset,
  getBrowserTheme,
  isDarkTheme,
  setTheme,
} from '@maple-design/cli-vue/docs/theme'
import { pages, searchIndexUrl } from 'virtual:docs-site'
import { iframeLoaders } from 'virtual:docs-iframes'
import ThemeProvider from '../../src/theme-provider'

const Landing = defineAsyncComponent(() => import('./Landing.vue'))
const MapleThemeMenu = defineAsyncComponent(() => import('./MapleThemeMenu.vue'))

useDocsDirection()
const route = useRoute()
const baseUrl = import.meta.env.BASE_URL || '/'
const siteTitle = __MAPLE_SITE__.title
const siteLogo = __MAPLE_SITE__.logo.startsWith('/') ? baseUrl + __MAPLE_SITE__.logo.slice(1) : __MAPLE_SITE__.logo
const siteRepository = __MAPLE_SITE__.repository || 'https://github.com/sparknest-team/maple-design-mobile'
const isIframeMode = typeof window !== 'undefined' && window.location.pathname.endsWith('-iframe.html')
const isMobileFrame = typeof window !== 'undefined' && window.frameElement?.id === 'mobile'
const isPlaygroundMode =
  typeof window !== 'undefined' &&
  !isIframeMode &&
  !isMobileFrame &&
  (new URLSearchParams(window.location.search).get('mode') === 'edit' ||
    window.location.hash.slice(1).startsWith('playground='))

const DemoWorkspace = defineAsyncComponent(async () => {
  const mod = (await import('@sparknest/ui-doc-preview-vue')) as Record<string, unknown>
  return (mod.DemoWorkspace as never) ?? { template: '<div />' }
})

async function loadLocalPlaygroundModules() {
  const [vue, ui, icons] = await Promise.all([
    import('vue'),
    import('../../src/index'),
    import('@maple-design/icons-vue'),
    import('./playground-styles'),
  ])
  return {
    vue,
    '@maple-design/ui-vue': ui,
    '@maple-design/icons-vue': icons,
  }
}

const loadLocalPlaygroundCompiler = () => import('@vue/compiler-sfc/dist/compiler-sfc.esm-browser.js')
const themeScope = isMobileFrame ? 'demo' : 'site'
const dark = ref(false)
const darkRef = computed(() => dark.value)

function syncStoredTheme() {
  const theme = getBrowserTheme(themeScope)
  if (currentTheme.value !== theme) {setTheme(theme)}
  dark.value = isDarkTheme(theme)
}

watch(
  currentTheme,
  (theme) => {
    if (theme) {dark.value = isDarkTheme(theme)}
  },
  { immediate: true },
)

onMounted(() => {
  syncStoredTheme()
  window.addEventListener('storage', syncStoredTheme)
})

onBeforeUnmount(() => window.removeEventListener('storage', syncStoredTheme))

const currentPage = computed(() => {
  const normalized = route.path
  return (
    pages.find((p) => p.path === normalized) ??
    pages.find((p) => p.path === normalized.replace(/\/?$/, '/'))
  )
})

const lang = computed<'zh-CN' | 'en-US'>(() =>
  route.path.startsWith('/en-US/') || route.query.language === 'en-US' ? 'en-US' : 'zh-CN',
)
const typesHeadingPattern = /^(?:types?|类型|类型定义|type\s+definitions?)$/i
const frontmatter = computed(() => currentPage.value?.frontmatter ?? {})
const headers = computed(() => {
  let inTypesSection = false
  return (currentPage.value?.headers ?? []).filter((header) => {
    if (header.level <= 2) {
      inTypesSection = header.level === 2 && typesHeadingPattern.test(header.title.trim())
      return true
    }
    return !(header.level === 3 && inTypesSection)
  })
})
const pageRef = computed(() => currentPage.value)
const pagesRef = computed(() => pages)

provideDocsContext({
  lang,
  page: pageRef,
  frontmatter,
  headers,
  pages: pagesRef,
  dark: darkRef,
  setDark: (value: boolean) => {
    dark.value = value
  },
  base: baseUrl,
})

const isLanding = computed(() => frontmatter.value?.layout === 'Landing')
const activeNavbar = computed(() => __MAPLE_SITE__.locales[lang.value].navbar)
const activeSidebar = computed(() => {
  const table = __MAPLE_SITE__.locales[lang.value].sidebar
  const matched = Object.keys(table)
    .filter((prefix) => route.path.startsWith(prefix))
    .sort((a, b) => b.length - a.length)[0]
  return matched ? table[matched] : []
})

const mobileFrameUrl = computed(() => {
  const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
  return cleanBase + route.fullPath
})

const notFound = ref(false)
watch(
  () => route.name,
  (name) => {
    notFound.value = name === 'not-found'
  },
  { immediate: true },
)
</script>

<template>
  <ThemeProvider :theme="currentThemePreset" :style="{ ...currentStyleVars, display: 'contents' }">
    <DemoIframeView v-if="isIframeMode" :loaders="iframeLoaders" />
    <DemoWorkspace
      v-else-if="isPlaygroundMode"
      default-mobile-viewport
      :load-local-modules="loadLocalPlaygroundModules"
      :load-local-compiler="loadLocalPlaygroundCompiler"
    />
    <main v-else-if="isMobileFrame" class="maple-mobile-screen">
      <router-view />
    </main>
    <DocsShell
      v-else
      :title="siteTitle"
      :logo="siteLogo"
      :home-path="`/${lang}/`"
      :repository="siteRepository"
      :navbar="activeNavbar"
      :sidebar="activeSidebar"
      :search-index-url="searchIndexUrl"
      :hide-sidebar="isLanding"
      :hide-toc="isLanding"
    >
      <template #navbar-end>
        <a
          class="ds-nav-link"
          href="https://themes.maple.show/vue/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ lang === 'en-US' ? 'Themes' : '主题广场' }}
        </a>
        <MapleThemeMenu />
      </template>
      <Landing v-if="isLanding" />
      <router-view v-else-if="!notFound" />
      <div v-else class="ds-md-doc">
        <h1>404</h1>
        <p>{{ lang === 'en-US' ? 'Page not found.' : '页面不存在。' }}</p>
      </div>
      <template v-if="!isLanding" #aside="{ headers: pageHeaders, activeSlug }">
        <MobilePreview :src="mobileFrameUrl" :locale="lang">
          <aside v-if="(pageHeaders?.length ? pageHeaders : headers).length" class="ds-toc">
            <p class="ds-toc-title">{{ lang === 'en-US' ? 'On this page' : '本页目录' }}</p>
            <a
              v-for="header in (pageHeaders?.length ? pageHeaders : headers)"
              :key="header.slug"
              :href="`#${header.slug}`"
              class="ds-toc-link"
              :class="{
                'ds-toc-link--h3': header.level === 3,
                'ds-toc-link--active': activeSlug === header.slug,
              }"
            >
              {{ header.title }}
            </a>
          </aside>
        </MobilePreview>
      </template>
    </DocsShell>
  </ThemeProvider>
</template>
