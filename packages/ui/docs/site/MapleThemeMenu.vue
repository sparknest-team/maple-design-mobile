<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DocsNavbarTools, useDocsContext } from '@sparknest/ui-doc-preview-vue'
import { pages } from 'virtual:docs-site'
import config from '@config'
import { currentTheme, getBrowserTheme, persistTheme, setTheme, type Theme } from '@maple-design/cli-vue/docs/theme'

const route = useRoute()
const router = useRouter()
const { lang, setDark } = useDocsContext()
const pagePaths = new Set(pages.map((p) => p.path))

const themeOptions = computed(() =>
  config.pc.header.themes.map((theme) => ({
    value: theme.value,
    label: theme[lang.value],
  })),
)

function selectLanguage(value: string) {
  if (value === lang.value) {return}
  const page = route.path.replace(/^\/(?:zh-CN|en-US)(?=\/|$)/, '') || '/'
  const path = '/' + value + page
  const localized = pagePaths.has(path)
  void router.push({
    path: localized ? path : '/' + value + '/',
    query: route.query,
    hash: localized ? route.hash : '',
  })
}

function apply(theme: Theme) {
  setTheme(theme)
  const dark = theme.toLowerCase().includes('dark')
  setDark(dark)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}

function select(value: string) {
  const theme = config.pc.header.themes.find((option) => option.value === value)?.value as Theme | undefined
  if (!theme) {return}
  apply(theme)
  persistTheme(theme, 'site')
  persistTheme(theme, 'demo')
}

function syncStoredTheme() {
  const theme = getBrowserTheme('site')
  if (currentTheme.value !== theme) {apply(theme)}
}

onMounted(() => {
  apply(getBrowserTheme('site'))
  window.addEventListener('storage', syncStoredTheme)
})

onBeforeUnmount(() => window.removeEventListener('storage', syncStoredTheme))
</script>

<template>
  <DocsNavbarTools
    class="maple-docs-tools"
    :repository="config.pc.header.github"
    :language="lang"
    :theme="currentTheme ?? config.defaultLightTheme"
    :themes="themeOptions"
    @theme-change="select"
    @language-change="selectLanguage"
  />
</template>

<style scoped>
.maple-docs-tools {
  --docs-tools-text: var(--site-text, inherit);
  --docs-tools-bg: var(--site-bg, #ffffff);
  --docs-tools-border: var(--site-line, #e5e7eb);
  --docs-tools-brand: var(--site-accent, #165dff);
  --docs-tools-hover: var(--site-panel, #f3f4f6);
}
</style>
