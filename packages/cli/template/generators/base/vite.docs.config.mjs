import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite'
import { vueMarkdownDocs } from '@sparknest/ui-doc-preview-vue/vite'

const bilingual = existsSync('docs/home.en-US.md')
const title = JSON.parse(readFileSync('package.json', 'utf8')).name

export default defineConfig({
  publicDir: 'public',
  plugins: [
    vueMarkdownDocs({
      docsDir: 'docs',
      pagePatterns: ['*.md', '../src/*/docs/*.md'],
      ignorePatterns: ['site/**'],
      resolvePage(filePath) {
        const match = /\/(?:src\/([^/]+)\/docs\/(zh-CN|en-US)|docs\/(home)\.(zh-CN|en-US))\.md$/.exec(filePath)
        if (!match) return
        const lang = match[2] ?? match[4]
        const prefix = lang === 'en-US' ? '/en/' : '/'
        return {
          path: match[1] ? prefix + match[1] + '/' : prefix,
          lang,
        }
      },
    }),
    vueJsx(),
    vue(),
  ],
  resolve: {
    alias: { [title + '/button']: resolve('src/button/index.ts') },
    dedupe: ['vue', 'vue-router'],
  },
  define: {
    __TEMPLATE_META__: JSON.stringify({ title, bilingual }),
  },
  build: {
    outDir: 'site',
  },
})
