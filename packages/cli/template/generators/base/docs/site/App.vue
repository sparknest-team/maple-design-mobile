<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { DemoIframeView, DocsShell, provideDocsContext } from '@sparknest/ui-doc-preview-vue'
import { pages } from 'virtual:docs-site'
import { iframeLoaders } from 'virtual:docs-iframes'

const route = useRoute()
const siteTitle = __TEMPLATE_META__.title
const isIframeMode = typeof window !== 'undefined' && window.location.pathname.endsWith('-iframe.html')
const lang = computed(() => (route.path.startsWith('/en/') ? 'en-US' : 'zh-CN'))
const currentPage = computed(() => pages.find((p) => p.path === route.path))

provideDocsContext({
  lang,
  page: currentPage,
  frontmatter: computed(() => currentPage.value?.frontmatter ?? {}),
  headers: computed(() => currentPage.value?.headers ?? []),
  pages: computed(() => pages),
  dark: computed(() => false),
  setDark: () => {},
  base: '/',
})

const navbar = computed(() =>
  lang.value === 'en-US' ? [{ text: 'Button', link: '/en/button/' }] : [{ text: '按钮', link: '/button/' }],
)
const sidebar = computed(() => [{ text: lang.value === 'en-US' ? 'Components' : '组件', children: navbar.value }])
</script>

<template>
  <DemoIframeView v-if="isIframeMode" :loaders="iframeLoaders" />
  <DocsShell v-else :title="siteTitle" :home-path="lang === 'en-US' ? '/en/' : '/'" :navbar="navbar" :sidebar="sidebar">
    <router-view />
  </DocsShell>
</template>
