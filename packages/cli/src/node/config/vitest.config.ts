import { existsSync, readFileSync } from 'node:fs'
import { cpus } from 'os'
import { dirname as pathDirname, resolve } from 'path'
import { fileURLToPath } from 'url'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'
import { configDefaults, defineConfig, type Plugin } from 'vitest/config'
import { SRC_DIR, VITE_RESOLVE_EXTENSIONS } from '../shared/constant.js'

const configDir = pathDirname(fileURLToPath(import.meta.url))

const cpuNum = Math.max(cpus().length - 1, 1)

// @vue/compiler-sfc resolves imported types (e.g. `defineEmits<TagEmits>()`) through the
// filesystem, falling back to TypeScript's `ts.sys` when no `fs` option is provided.
// TypeScript 7 ships without `ts.sys`, so that fallback disappeared and every SFC using
// an imported type failed to compile with "No fs option provided to `compileScript` in
// non-Node environment". Supply the filesystem explicitly through `script.fs`.
const vueScriptFs = {
  fileExists: (file: string) => existsSync(file),
  readFile: (file: string) => readFileSync(file, 'utf-8'),
}

const sharedVueDomRealm: Plugin = {
  name: 'maple:shared-vue-dom-realm',
  enforce: 'post',
  config(config) {
    // Vitest's pre config hook has already merged CLI isolation into the config.
    // Non-isolated workers cache Vue's document, so their files must share one
    // environment setup/teardown batch rather than recreate jsdom for each task.
    // vitest 5 removed `poolOptions`, so pinning one worker is expressed as maxWorkers.
    const { isolate } = config.test ?? {}
    if (isolate !== false) {
      return
    }
    return {
      test: {
        maxWorkers: 1,
      },
    }
  },
}

export default defineConfig({
  server: { host: '127.0.0.1' },
  resolve: {
    extensions: VITE_RESOLVE_EXTENSIONS,
    // Demo imports must resolve to the source under test, not require a prior library build.
    alias: [{ find: /^@maple-design\/ui-vue$/, replacement: resolve(SRC_DIR, 'index.ts') }],
  },

  plugins: [vue({ script: { fs: vueScriptFs } }), jsx(), sharedVueDomRealm],

  test: {
    // Large component suites create a jsdom per file; bound their memory/IO
    // pressure so ordinary test commands remain stable alongside type checks.
    maxWorkers: Math.min(cpuNum, 4),
    // Test authored component sources only; .maple contains copied CLI/site tests.
    include: configDefaults.include.map((pattern) => `src/${pattern}`),
    environment: 'jsdom',
    setupFiles: [resolve(configDir, 'vitest.setup.js')],
    coverage: {
      provider: 'istanbul',
      exclude: [
        '**/*.d.ts',
        '**/*.md',
        '**/example/**',
        '**/__tests__/**',
        'node_modules/**',
        '.maple/**',
        'es/**',
        'lib/**',
        'site/**',
        'umd/**',
        'docs/**',
        'coverage/**',
        'types/**',
        'shims/**',
        'maple.config.mjs',
      ],
    },
    globals: true,
  },
})
