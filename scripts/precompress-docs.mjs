import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

const targetDir = resolve(process.argv[2] || 'packages/ui/site')
const COMPRESSIBLE_EXTS = new Set(['.js', '.mjs', '.css', '.json', '.svg', '.html', '.txt', '.xml'])
const MIN_BYTES = 1024

let count = 0
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(fullPath)
      continue
    }
    if (!entry.isFile()) {
      continue
    }
    const ext = extname(entry.name).toLowerCase()
    if (!COMPRESSIBLE_EXTS.has(ext)) {
      continue
    }
    const st = statSync(fullPath)
    if (st.size < MIN_BYTES) {
      continue
    }
    const raw = readFileSync(fullPath)
    const gz = gzipSync(raw, { level: 9 })
    if (gz.length < raw.length) {
      writeFileSync(`${fullPath}.gz`, gz)
      count += 1
    }
  }
}

walk(targetDir)
console.log(`Precompressed ${count} static text assets (.gz level-9) in ${targetDir}`)
