<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useDocsContext } from '@sparknest/ui-doc-preview-vue'
import MapleLanding from '@maple-design/cli-vue/docs/landing'

const { lang } = useDocsContext()
const router = useRouter()
</script>

<template>
  <main id="main-content" class="maple-landing" tabindex="-1">
    <MapleLanding
      :language="lang"
      :companion-href="'https://cedar.show/vue/' + lang + '/'"
      @start="router.push('/' + lang + '/guide/quickstart/')"
    />
  </main>
</template>

<style scoped>
.maple-landing {
  padding-top: 1.5rem;
}
</style>
