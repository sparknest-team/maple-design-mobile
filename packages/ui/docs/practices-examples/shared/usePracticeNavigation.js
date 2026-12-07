import { useRoute, useRouter } from 'vue-router'

export function usePracticeNavigation() {
  const route = useRoute()
  const router = useRouter()
  function go(page, query = {}) {
    router.push({ path: `/${route.path.startsWith('/en-US/') ? 'en-US' : 'zh-CN'}/practices/${page}/`, query })
  }
  function href(page, query = {}) {
    return router.resolve({ path: `/${route.path.startsWith('/en-US/') ? 'en-US' : 'zh-CN'}/practices/${page}/`, query })
      .href
  }
  return { route, go, href }
}
