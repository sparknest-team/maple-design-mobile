import { createApp } from 'vue'
import VarletUI from '@maple-design/ui-vue'
import App from './App.vue'
import '@maple-design/ui-vue/es/style'
import '@maple-design/touch-emulator-vue'

createApp(App).use(VarletUI).mount('#app')
