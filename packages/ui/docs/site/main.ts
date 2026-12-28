import { createApp, defineAsyncComponent } from 'vue'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import '@maple-design/touch-emulator-vue'
import { installScrollHash } from '@sparknest/ui-doc-preview-vue'
import '@sparknest/ui-doc-preview-vue/style.css'
import '@maple-foundation'
import './docs.css'
import { loaders, pages } from 'virtual:docs-site'
import Locale from '../../src/locale'
import App from './App.vue'
import { resolveMobileRouterPath } from './mobile-frame-path'

Locale.add('zh-CN', Locale.zhCN)
Locale.add('en-US', Locale.enUS)

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/zh-CN/' },
  { path: '/zh-CN/guide/design-token-reference/', redirect: '/zh-CN/guide/design-tokens/' },
  { path: '/en-US/guide/design-token-reference/', redirect: '/en-US/guide/design-tokens/' },
  { path: '/zh-CN/practices/utility-spec/', redirect: '/zh-CN/guide/style/utilities/' },
  { path: '/en-US/practices/utility-spec/', redirect: '/en-US/guide/style/utilities/' },
]

for (const page of pages) {
  if (typeof page.frontmatter?.redirectTo === 'string') {
    routes.push({ path: page.path, redirect: page.frontmatter.redirectTo })
    continue
  }
  const loader = loaders[page.path]
  if (!loader) {continue}
  routes.push({
    path: page.path,
    component: defineAsyncComponent(loader),
  })
}

routes.push({ path: '/:pathMatch(.*)*', name: 'not-found', component: { template: '<div />' } })

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {return savedPosition}
    if (to.hash) {return { el: to.hash, behavior: 'auto' }}
    return { top: 0 }
  },
})

router.afterEach((to, from, failure) => {
  if (!failure && from.matched.length && typeof window !== 'undefined' && window.frameElement?.id === 'mobile') {
    window.parent.postMessage({ mapleDocsPath: to.fullPath }, location.origin)
  }
  const english = to.path.startsWith('/en-US/') || to.query.language === 'en-US'
  Locale.use(english ? 'en-US' : 'zh-CN')
  if (typeof document !== 'undefined') {document.documentElement.lang = english ? 'en-US' : 'zh-CN'}
})

const isMobilePreviewFrame =
  typeof window !== 'undefined' &&
  !location.pathname.endsWith('-iframe.html') &&
  window.frameElement?.id === 'mobile'

function syncMobileRoute(rawPath: unknown) {
  const path = resolveMobileRouterPath(rawPath, import.meta.env.BASE_URL)
  if (path && path !== router.currentRoute.value.fullPath) {
    void router.replace(path)
  }
}

if (isMobilePreviewFrame) {
  document.documentElement.classList.add('maple-mobile-preview')
  window.addEventListener('message', (event: MessageEvent) => {
    if (event.source !== window.parent || event.origin !== location.origin) {
      return
    }
    syncMobileRoute(event.data?.mapleDocsNavigate)
  })
  window.parent.postMessage({ mapleDocsReady: true }, location.origin)
}

const app = createApp(App)
app.use(router)

router.isReady().then(() => {
  if (isMobilePreviewFrame) {
    try {
      if (window.parent !== window && window.parent.location.origin === location.origin) {
        syncMobileRoute(
          window.parent.location.pathname + window.parent.location.search + window.parent.location.hash,
        )
      }
    } catch {
      /* cross-origin parent */
    }
  }
  installScrollHash(router, '.ds-md-doc')
  app.mount('#app')
})
