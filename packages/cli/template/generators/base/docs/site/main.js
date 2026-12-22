import { createApp, defineAsyncComponent } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import '@maple-design/touch-emulator-vue'
import '@sparknest/ui-doc-preview-vue/style.css'
import { loaders, pages } from 'virtual:docs-site'
import App from './App.vue'

const routes = pages
  .filter((page) => loaders[page.path])
  .map((page) => ({ path: page.path, component: defineAsyncComponent(loaders[page.path]) }))

const router = createRouter({
  history: createWebHistory('/'),
  routes,
})

const app = createApp(App)
app.use(router)
router.isReady().then(() => app.mount('#app'))
