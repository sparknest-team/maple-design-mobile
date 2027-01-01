import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { version as vueVersion } from 'vue'
import {
  documentationRedirect,
  getDocumentationPlugins,
  getDocumentationViteOptions,
  getMapleConfig,
  getSectionMenu,
} from '@maple-design/cli-vue/docs'
import previewPackage from '@sparknest/ui-doc-preview-vue/package.json' with { type: 'json' }
import { expandGroupedDemoMarkdown, vueMarkdownDocs } from '@sparknest/ui-doc-preview-vue/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import iconPackage from '../icons/package.json' with { type: 'json' }
import sharedPackage from '../shared/package.json' with { type: 'json' }
import usePackage from '../use/package.json' with { type: 'json' }
import { docPath } from './docs/site/doc-path.mjs'
import uiPackage from './package.json' with { type: 'json' }
import { prepareMapleDocs } from './scripts/prepare-docs.mjs'

if (process.argv.includes('build')) {
  prepareMapleDocs('site')
}

const maple = await getMapleConfig(true)
const docsVite = getDocumentationViteOptions(maple)
const base = process.env.FX_BASE || '/'
const projRoot = fileURLToPath(new URL('./', import.meta.url))
const localPreviewRoot = resolve(projRoot, '../../../design-ui/packages/ui-doc-preview')
const hasLocalPreview = existsSync(resolve(localPreviewRoot, 'dist/index.js'))
// Pre-bundle dayjs together with all locale/plugin subpaths used by src/.
// In Vite 8 (Rolldown), chunk fileHash ignores chunk.exports, so discovering
// dayjs/locale/*.js lazily after dayjs leaves a stale dayjs.js missing export `t`.
const dayjsOptimizeDeps = [
  'dayjs',
  'dayjs/locale/zh-cn.js',
  'dayjs/locale/zh-tw.js',
  'dayjs/locale/zh-hk.js',
  'dayjs/locale/ja.js',
  'dayjs/locale/fa.js',
  'dayjs/plugin/advancedFormat.js',
  'dayjs/plugin/customParseFormat.js',
  'dayjs/plugin/quarterOfYear.js',
  'dayjs/plugin/timezone.js',
  'dayjs/plugin/utc.js',
  'dayjs/plugin/weekOfYear.js',
  'dayjs/plugin/weekYear.js',
]
const logo = /^https?:\/\//.test(maple.logo) ? maple.logo : '/' + maple.logo.replace(/^\/+/, '')

const sfcFs = {
  fileExists: (file: string) => existsSync(file),
  readFile: (file: string) => {
    try {
      return readFileSync(file, 'utf-8')
    } catch {
      return undefined
    }
  },
  realpath: (file: string) => {
    try {
      return realpathSync(file)
    } catch {
      return file
    }
  },
}

const locales = ['zh-CN', 'en-US'] as const
const siteLocales = Object.fromEntries(
  locales.map((lang) => {
    const link = (id: string) => docPath(lang, id)
    const sidebar: Record<string, { text: string; children: { text: string; link: string }[] }[]> = {}
    const navbar = maple.pc.sections.map((section) => {
      const groups: (typeof sidebar)[string] = []
      let currentGroup: (typeof groups)[number] | undefined
      for (const item of getSectionMenu(maple.pc.menu, section, maple.pc.sections)) {
        if (item.type === 1) {
          const title = item.text[lang]
          currentGroup = groups.find((group) => group.text === title)
          if (!currentGroup) {
            currentGroup = { text: title, children: [] }
            groups.push(currentGroup)
          }
        } else if (item.doc) {
          currentGroup?.children.push({ text: item.text[lang], link: link(item.doc) })
        }
      }
      const prefixes = section.docs ? section.docs.map(link) : ['/' + lang + '/components/']
      for (const prefix of prefixes) {
        sidebar[prefix] = groups
      }
      const match = section.docs ? '^(?:' + prefixes.join('|') + ')$' : '^/' + lang + '/components/'
      return {
        text: section.text[lang],
        link: link(section.entry),
        activeMatch: match,
      }
    })
    return [lang, { navbar, sidebar }]
  }),
)

const subcomponentPages = new Map([
  ['/zh-CN/form-item/', '/zh-CN/components/form/#formitem-props'],
  ['/en-US/form-item/', '/en-US/components/form/#formitem-props'],
  ['/en-US/time-range-picker/', '/en-US/components/time-range/#timerangepicker-range-panel'],
])
const pageFileByVirtualId = new Map<string, string>()

export default defineConfig({
  base,
  publicDir: 'public',
  define: {
    __MAPLE_SITE__: JSON.stringify({
      title: 'Maple Design Mobile',
      logo,
      repository: maple.pc?.header?.github || 'https://github.com/sparknest-team/maple-design-mobile',
      locales: siteLocales,
    }),
    __DEMO_PLAYGROUND__: JSON.stringify({
      name: uiPackage.name,
      version: uiPackage.version,
      iconsVersion: iconPackage.version,
      vueVersion,
      demoDependencies: {
        ...uiPackage.dependencies,
        [sharedPackage.name]: sharedPackage.version,
        [usePackage.name]: usePackage.version,
        [iconPackage.name]: iconPackage.version,
        '@sparknest/ui-doc-preview-vue': /^link:|^file:/.test(
          uiPackage.devDependencies['@sparknest/ui-doc-preview-vue'],
        )
          ? `^${previewPackage.version}`
          : uiPackage.devDependencies['@sparknest/ui-doc-preview-vue'],
        'vue-router': uiPackage.devDependencies['vue-router'],
        shiki: uiPackage.devDependencies.shiki,
      },
    }),
  },
  resolve: {
    ...docsVite.resolve,
    dedupe: ['vue', 'vue-router'],
    alias: [
      ...(hasLocalPreview
        ? [
            { find: /^@sparknest\/ui-doc-preview-vue$/, replacement: resolve(localPreviewRoot, 'dist/index.js') },
            {
              find: /^@sparknest\/ui-doc-preview-vue\/style\.css$/,
              replacement: resolve(localPreviewRoot, 'dist/style.css'),
            },
          ]
        : []),
      ...(Array.isArray(docsVite.resolve?.alias) ? docsVite.resolve.alias : []),
    ],
  },
  css: {
    ...docsVite.css,
    preprocessorMaxWorkers: 0,
  },
  optimizeDeps: {
    include: ['vue-router', ...dayjsOptimizeDeps],
    ...(hasLocalPreview ? { exclude: ['@sparknest/ui-doc-preview-vue'] } : {}),
  },
  server: {
    host: maple.host,
    port: maple.port,
    ...(hasLocalPreview ? { fs: { allow: [resolve(projRoot, '../..'), localPreviewRoot] } } : {}),
  },
  build: {
    outDir: 'site',
    cssCodeSplit: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          minSize: 20000,
          groups: [
            { name: 'vendor-vue', test: /node_modules\/(?:vue|@vue|vue-router)\// },
            { name: 'vendor-docs-shell', test: /(?:@sparknest\/ui-doc-preview-vue|packages\/ui-doc-preview\/)/ },
            { name: 'vendor-highlight', test: /node_modules\/(?:shiki|highlight\.js|prismjs)\// },
            { name: 'vendor-icons', test: /packages\/icons\// },
            {
              name: 'vendor-ui-core',
              test: (id) =>
                /packages\/(?:shared|use)\//.test(id) ||
                (/packages\/ui\/(?:src|es)\//.test(id) &&
                  !id.includes('__demos__') &&
                  !id.includes('/example/') &&
                  !id.includes('/examples/') &&
                  !id.includes('/docs/')),
            },
          ],
        },
      },
    },
  },
  plugins: [
    ...getDocumentationPlugins(),
    {
      name: 'maple:virtual-doc-page-assets',
      enforce: 'pre',
      resolveId(id, importer) {
        if (!importer || !id.startsWith('.')) {
          return
        }
        const match = importer.match(/(\/@ds-page\/\d+\.vue)(?:$|\?)/)
        const ownerFile = match ? pageFileByVirtualId.get(match[1]) : undefined
        if (ownerFile) {
          return this.resolve(id, ownerFile, { skipSelf: true })
        }
      },
    },
    {
      name: 'maple:code-demo-theme',
      enforce: 'pre',
      resolveId(id, importer) {
        if (importer?.startsWith('\0maple-themed:')) {
          return
        }
        if (['basic-usage', 'word-wrap'].some((name) => id === resolve('src/code/example/demos', name + '.vue'))) {
          return '\0maple-themed:' + id
        }
      },
      load(id) {
        const prefix = '\0maple-themed:'
        if (!id.startsWith(prefix)) {
          return
        }
        return [
          'import Demo from ' + JSON.stringify(id.slice(prefix.length)),
          'import { themedCodeDemo } from ' + JSON.stringify(resolve('docs/site/ThemedCodeDemo.ts')),
          'export default themedCodeDemo(Demo)',
        ].join('\n')
      },
    },
    vueMarkdownDocs({
      docsDir: 'docs',
      pagePatterns: ['*.zh-CN.md', '*.en-US.md', '../src/*/docs/*.md'],
      ignorePatterns: ['site/**'],
      base,
      siteTitle: 'Maple Design Mobile',
      resolvePage(filePath, raw) {
        const match =
          /\/src\/([^/]+)\/docs\/(zh-CN|en-US)\.md$/.exec(filePath) ??
          /\/docs\/([^/]+)\.(zh-CN|en-US)\.md$/.exec(filePath)
        if (!match) {
          const supplement = /\/src\/([^/]+)\/docs\/([^/]+)\.md$/.exec(filePath)
          if (supplement) {
            return {
              path: docPath('zh-CN', supplement[1]) + supplement[2] + '/',
              lang: 'zh-CN',
              content: raw,
            }
          }
          return null
        }
        const [, id, lang] = match
        return {
          path: docPath(lang, id),
          lang,
          content: !documentationRedirect(raw) ? expandGroupedDemoMarkdown(raw, filePath) : raw,
        }
      },
      extraPages: (discovered) => {
        const extras = locales.map((lang) => ({
          path: '/' + lang + '/',
          lang,
          content: '',
          frontmatter: { title: 'Home', layout: 'Landing', sidebar: false, toc: false, lang },
        }))
        pageFileByVirtualId.clear()
        const allPages = [...discovered]
        for (const extra of extras) {
          if (extra && !allPages.some((p) => p.path === extra.path)) {
            allPages.push(extra)
          }
        }
        allPages.forEach((p, index) => {
          if (p.filePath) {
            pageFileByVirtualId.set(`/@ds-page/${index}.vue`, p.filePath)
          }
        })
        return extras
      },
      normalizeLink: (href) => {
        const target = subcomponentPages.get(href) ?? href
        if (!target.startsWith('/') || target.startsWith('//')) {
          return target
        }
        const normalizedBase = base.endsWith('/') ? base : `${base}/`
        if (normalizedBase !== '/' && !target.startsWith(normalizedBase)) {
          return normalizedBase.slice(0, -1) + target
        }
        return target
      },
      components: {
        ShowcaseOverview: resolve('docs/components/ShowcaseOverview.vue'),
        ComponentComparison: resolve('docs/components/ComponentComparison.vue'),
        ComponentResourcesDownload: resolve('docs/components/ComponentResourcesDownload.vue'),
        IconResourcesDownload: resolve('docs/components/IconResourcesDownload.vue'),
      },
    }),
    vue({ script: { fs: sfcFs } }),
  ],
})
