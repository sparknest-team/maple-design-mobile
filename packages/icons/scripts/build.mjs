import { spawn } from 'node:child_process'
import { rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { downlevelVueDeclarations, normalizeVueTypeFiles, writeDualDeclarations } from '@sparknest/ui-build-vue'
import vue from '@vitejs/plugin-vue'
import { API } from 'typescript/sync'
import { build } from 'vite'

const root = resolve(import.meta.dirname, '..')
const runTypes = () =>
  new Promise((done, fail) => {
    const child = spawn('tsc', ['--runExternalCode', '-p', 'tsconfig.build.json'], {
      cwd: root,
      stdio: 'inherit',
    })
    child.on('error', fail)
    child.on('exit', (code) => (code === 0 ? done() : fail(new Error(`TypeScript exited with ${code}`))))
  })

await Promise.all(['es', 'lib', 'types'].map((dir) => rm(resolve(root, dir), { recursive: true, force: true })))

const modules = (format, outDir, extension) =>
  build({
    root,
    configFile: false,
    logLevel: 'warn',
    plugins: [vue()],
    build: {
      copyPublicDir: false,
      emptyOutDir: false,
      minify: false,
      outDir,
      rollupOptions: {
        input: resolve(root, 'src/index.ts'),
        external: ['vue'],
        preserveEntrySignatures: 'strict',
        output: {
          format,
          preserveModules: true,
          preserveModulesRoot: resolve(root, 'src'),
          entryFileNames: `[name].${extension}`,
          exports: 'named',
        },
      },
    },
  })

await runTypes()
await Promise.all([modules('es', 'es', 'mjs'), modules('cjs', 'lib', 'cjs')])
await normalizeVueTypeFiles(resolve(root, 'types'))
// ui-build 1.6 起声明降级要求 TypeScript 7 原生 API（createSnapshot / createSourceFile），
// AST 谓词另从 typescript/ast 取，不能再用 typescript-js（TS 6）实例。
const ts7 = new API()
downlevelVueDeclarations(root, 'types', ts7)
writeDualDeclarations(resolve(root, 'types'), ts7)
