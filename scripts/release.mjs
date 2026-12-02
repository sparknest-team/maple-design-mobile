import { release } from '@maple-design/cli-vue'
import { checkVueArtifacts, checkVueSources } from '@sparknest/ui-build-vue/quality/bin/vue-compat-check.mjs'
import { verifyNativeAcceptance } from '@sparknest/vuepress-plugins-vue/quality/browser/native-acceptance.mjs'
import { runTaskQueue } from './build.mjs'

await release({
  task: async () => {
    checkVueSources(process.cwd())
    await runTaskQueue()
    await checkVueArtifacts(process.cwd())
    await verifyNativeAcceptance(process.cwd(), 'maple')
  },
})
