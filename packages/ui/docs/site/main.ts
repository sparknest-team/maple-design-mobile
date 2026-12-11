import { createApp, defineAsyncComponent } from 'vue'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { installScrollHash } from '@sparknest/ui-doc-preview-vue'
import '@sparknest/ui-doc-preview-vue/style.css'
import '@maple-foundation'
import './docs.css'
import { loaders, pages } from 'virtual:docs-site'
import Locale from '../../src/locale'
import App from './App.vue'

Locale.add('zh-CN', Locale.zhCN)
Locale.add('en-US', Locale.enUS)

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/zh-CN/' },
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

if (typeof window !== 'undefined' && !location.pathname.endsWith('-iframe.html') && window.frameElement?.id === 'mobile') {
  document.documentElement.classList.add('maple-mobile-preview')
  if (!('ontouchstart' in window)) {
    void import('@maple-design/touch-emulator-vue')
  }
  window.addEventListener('message', (event: MessageEvent) => {
    if (event.source !== window.parent || event.origin !== location.origin) {return}
    const path = event.data?.mapleDocsNavigate
    if (typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && path !== router.currentRoute.value.fullPath) {
      void router.replace(path)
    }
  })
  window.parent.postMessage({ mapleDocsReady: true }, location.origin)
}

const app = createApp(App)
app.use(router)

router.isReady().then(() => {
  installScrollHash(router, '.ds-md-doc')
  app.mount('#app')
})
