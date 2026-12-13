<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DocsNavbarTools, useDocsContext } from '@sparknest/ui-doc-preview-vue'
import { pages } from 'virtual:docs-site'
import config from '@config'
import { currentTheme, isDarkTheme, persistTheme, setTheme, type Theme } from '@maple-design/cli-vue/docs/theme'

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

function select(value: string) {
  const theme = config.pc.header.themes.find((option) => option.value === value)?.value as Theme | undefined
  if (!theme) {return}
  setTheme(theme)
  setDark(isDarkTheme(theme))
  persistTheme(theme, 'site')
  persistTheme(theme, 'demo')
}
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
  --docs-tools-text: var(--site-text);
  --docs-tools-bg: var(--site-bg);
  --docs-tools-border: var(--site-line);
  --docs-tools-brand: var(--site-accent);
  --docs-tools-hover: var(--site-panel);
}
</style>
