import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { buildSnapshot, suffix } from './snapshots.mjs'

const [packageDir, output, expectedVersion] = process.argv.slice(2)
if (!packageDir || !output) {
  throw new Error('Usage: node build-snapshot.mjs <ui package directory> <output directory> [expected version]')
}
const { name, version } = JSON.parse(await readFile(join(packageDir, 'package.json')))
if (name !== '@maple-design/ui-vue' || (expectedVersion && version !== expectedVersion)) {
  throw new Error('Package does not match the requested Maple release')
}
const bytes = await buildSnapshot(await realpath(join(packageDir, 'src')), version)
await mkdir(output, { recursive: true })
await writeFile(join(output, version + suffix), bytes)
console.log(`Built ${name}@${version}: ${bytes.length} bytes`)
