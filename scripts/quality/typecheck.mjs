import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ui = fileURLToPath(new URL('../../packages/ui/', import.meta.url))
const require = createRequire(resolve(ui, 'package.json'))
const manifest = require.resolve('typescript/package.json')
const compiler = resolve(dirname(manifest), require(manifest).bin.tsc)
// Keep the Vue mapper in its protocol process, as in the declaration build.
const result = spawnSync(process.execPath, [compiler, '--runExternalCode', '--noEmit', ...process.argv.slice(2)], {
  cwd: ui,
  env: { ...process.env, VUE_CONTENT_MAPPER_WORKERS: process.env.VUE_CONTENT_MAPPER_WORKERS ?? '1' },
  stdio: 'inherit',
})
if (result.error) {
  throw result.error
}
process.exitCode = result.status ?? 1
