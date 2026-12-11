import { defineComponent, h, type Component } from 'vue'
import { currentTheme } from '@maple-design/cli-vue/docs/theme'

export function themedCodeDemo(demo: Component) {
  return defineComponent({
    setup() {
      return () => h(demo, { dark: currentTheme.value?.toLowerCase().includes('dark') ?? false })
    },
  })
}
