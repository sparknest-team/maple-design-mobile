<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  DemoIframeView,
  DocsShell,
  MobilePreview,
  provideDocsContext,
  useDocsDirection,
} from '@sparknest/ui-doc-preview-vue'
import { currentStyleVars, currentThemePreset } from '@maple-design/cli-vue/docs/theme'
import { pages } from 'virtual:docs-site'
import { iframeLoaders } from 'virtual:docs-iframes'
import ThemeProvider from '../../src/theme-provider'
import Landing from './Landing.vue'
import MapleThemeMenu from './MapleThemeMenu.vue'

useDocsDirection()
const route = useRoute()
const baseUrl = import.meta.env.BASE_URL || '/'
const siteTitle = __MAPLE_SITE__.title
const siteLogo = __MAPLE_SITE__.logo.startsWith('/') ? baseUrl + __MAPLE_SITE__.logo.slice(1) : __MAPLE_SITE__.logo
const isIframeMode = typeof window !== 'undefined' && window.location.pathname.endsWith('-iframe.html')
const isMobileFrame = typeof window !== 'undefined' && window.frameElement?.id === 'mobile'
const dark = ref(false)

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
const frontmatter = computed(() => currentPage.value?.frontmatter ?? {})
const headers = computed(() => currentPage.value?.headers ?? [])
const pageRef = computed(() => currentPage.value)
const pagesRef = computed(() => pages)

provideDocsContext({
  lang,
  page: pageRef,
  frontmatter,
  headers,
  pages: pagesRef,
  dark,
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

const searchDocs = computed(() =>
  pages.map((p) => ({
    path: p.path,
    title: p.title,
    lang: p.lang,
    excerpt: (p.searchText ?? '').slice(0, 120),
  })),
)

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
    <main v-else-if="isMobileFrame" class="maple-mobile-screen">
      <router-view />
    </main>
    <DocsShell
      v-else
      :title="siteTitle"
      :logo="siteLogo"
      :home-path="`/${lang}/`"
      :navbar="activeNavbar"
      :sidebar="activeSidebar"
      :search-docs="searchDocs"
      :hide-sidebar="isLanding"
      :hide-toc="isLanding"
    >
      <template #navbar-end>
        <MapleThemeMenu />
      </template>
      <Landing v-if="isLanding" />
      <router-view v-else-if="!notFound" />
      <div v-else class="ds-md-doc">
        <h1>404</h1>
        <p>{{ lang === 'en-US' ? 'Page not found.' : '页面不存在。' }}</p>
      </div>
      <template v-if="!isLanding" #aside="{ headers: pageHeaders }">
        <MobilePreview :src="mobileFrameUrl" :locale="lang">
          <aside v-if="pageHeaders.length" class="ds-toc">
            <p class="ds-toc-title">{{ lang === 'en-US' ? 'On this page' : '本页目录' }}</p>
            <a
              v-for="header in pageHeaders"
              :key="header.slug"
              :href="`#${header.slug}`"
              class="ds-toc-link"
              :class="{ 'ds-toc-link--h3': header.level === 3 }"
            >
              {{ header.title }}
            </a>
          </aside>
        </MobilePreview>
      </template>
    </DocsShell>
  </ThemeProvider>
</template>
