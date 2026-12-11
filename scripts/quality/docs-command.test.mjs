import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('../../packages/cli/bin/cli.mjs', import.meta.url))

test('documentation commands dispatch only to the project Vite installation', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'maple-vite-docs-'))
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { cwd, encoding: 'utf8' })
  try {
    assert.match(run('build').stderr, /vite\.docs\.config/)
    assert.match(run('dev', '--draft').stderr, /unknown option/)
    const vitePkg = join(cwd, 'node_modules/vite/bin')
    await mkdir(vitePkg, { recursive: true })
    await writeFile(join(cwd, 'vite.docs.config.mts'), 'export default {}')
    await writeFile(join(cwd, 'node_modules/vite/package.json'), JSON.stringify({ name: 'vite' }))
    await writeFile(join(vitePkg, 'vite.js'), 'console.log(JSON.stringify(process.argv.slice(2)))')
    for (const [args, expected] of [
      [
        ['dev', '--force'],
        ['--config', 'vite.docs.config.mts', '--force'],
      ],
      [['build'], ['build', '--config', 'vite.docs.config.mts', '--outDir', join(await realpath(cwd), 'site')]],
    ]) {
      const result = run(...args)
      assert.equal(result.status, 0, result.stderr)
      const actual = JSON.parse(result.stdout)
      assert.deepEqual(actual, expected)
    }
  } finally {
    await rm(cwd, { recursive: true, force: true })
  }
})
