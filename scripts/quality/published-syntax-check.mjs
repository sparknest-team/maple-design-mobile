import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { babelParse } from '@vue/compiler-sfc'

// Check emitted JavaScript, including generated helpers and on-demand modules.
for (const directory of ['ui/es', 'ui/lib', 'ui/umd', 'shared/lib', 'use/lib']) {
  const root = resolve('packages', directory)
  const files = readdirSync(root, { recursive: true }).filter((name) => /\.(?:mjs|cjs|js)$/.test(name))
  assert.ok(files.length, `Missing published JavaScript in ${root}`)
  for (const name of files) {
    const file = resolve(root, name)
    const source = readFileSync(file, 'utf8')
    if (!source.includes('??') && !source.includes('?.')) {
      continue
    }
    const { tokens } = babelParse(source, { sourceType: 'unambiguous', tokens: true })
    for (const { type, value, loc } of tokens) {
      if (type.label === '?.' || type.label === '??' || (type.label === '_=' && value === '??=')) {
        throw new Error(`${file}:${loc.start.line} contains an operator above the ES2019 target`)
      }
    }
  }
}
