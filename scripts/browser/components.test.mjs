import { fileURLToPath } from 'node:url'
import { defineProductionNavigationTests } from '@sparknest/ui-doc-preview-vue/quality/browser/navigation-gate.mjs'
import { defineProductionComponentTests } from '@sparknest/ui-doc-preview-vue/quality/browser/runner.mjs'

defineProductionNavigationTests({ root: fileURLToPath(new URL('../../', import.meta.url)), library: 'maple' })
defineProductionComponentTests({ root: fileURLToPath(new URL('../../', import.meta.url)), library: 'maple' })
