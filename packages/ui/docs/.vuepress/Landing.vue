<script setup lang="ts">
import { usePageLang } from 'vuepress/client'
import Layout from './MapleLayout.vue'
import { useRouter } from 'vue-router'
import MapleLanding from '@maple-design/cli-vue/docs/landing'
const lang = usePageLang()
const router = useRouter()
</script>

<template>
  <Layout>
    <template #default>
      <main id="main-content" class="maple-landing" tabindex="-1">
        <MapleLanding :language="lang" :companion-href="'https://cedar.show/vue/' + lang + '/'" @start="router.push('/' + lang + '/guide/quickstart/')" />
      </main>
    </template>
  </Layout>
</template>

<style scoped>
.maple-landing { padding-top: var(--navbar-height, 3.75rem); }
</style>
