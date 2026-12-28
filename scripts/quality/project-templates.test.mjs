import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { delimiter, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const root = fileURLToPath(new URL('../../', import.meta.url))
const require = createRequire(resolve(root, 'packages/cli/package.json'))
const read = (path) => readFileSync(resolve(root, path), 'utf8')

test('public utility styles and extension JSON files resolve through real package exports', () => {
  for (const name of [
    '@maple-design/ui-vue/utilities/style',
    '@maple-design/ui-vue/json/area.json',
    '@maple-design/ui-vue/highlight/web-types.en-US.json',
    '@maple-design/ui-vue/highlight/web-types.zh-CN.json',
  ]) {
    assert.ok(existsSync(require.resolve(name)), name)
  }
})
test('real compiled CLI honors --locale and writes a standalone package with the requested name', (t) => {
  const folder = mkdtempSync(resolve(tmpdir(), 'maple-template-cli-'))
  t.after(() => rmSync(folder, { recursive: true, force: true }))
  const result = spawnSync(
    process.execPath,
    [resolve(root, 'packages/cli/bin/cli.mjs'), 'gen', '--name', 'example-ui-vue', '--sfc', '--locale'],
    { cwd: folder, encoding: 'utf8', timeout: 30000 },
  )
  assert.equal(result.status, 0, result.stderr)
  const pkg = JSON.parse(readFileSync(resolve(folder, 'example-ui-vue/package.json'), 'utf8'))
  assert.equal(pkg.name, 'example-ui-vue')
  const workspace = parse(read('pnpm-workspace.yaml'))
  assert.equal(pkg.devDependencies.typescript, workspace.catalog.typescript)
  const generated = resolve(folder, 'example-ui-vue')
  const config = parse(readFileSync(resolve(generated, 'pnpm-workspace.yaml'), 'utf8'))
  assert.equal(config.overrides.typescript, '$typescript')
  assert.ok(!existsSync(resolve(generated, '.pnpmfile.cjs')))
  assert.match(pkg.devDependencies['@maple-design/ui-vue'], /^\^\d/)
  assert.ok(
    Object.values(pkg.devDependencies).every(
      (version) => !version.startsWith('workspace:') && !version.startsWith('catalog:'),
    ),
  )
  assert.ok(existsSync(resolve(folder, 'example-ui-vue/src/locale')))
  assert.equal(pkg.scripts.dev, 'vite --config vite.docs.config.mjs')
  assert.equal(pkg.scripts.build, 'vite build --config vite.docs.config.mjs --outDir site')
  const project = resolve(folder, 'example-ui-vue')
  for (const locale of ['zh-CN', 'en-US']) {
    const markdown = readFileSync(resolve(project, 'src/button/docs', locale + '.md'), 'utf8')
    const demos = [...markdown.matchAll(/<demo src="([^"]+)"><\/demo>/g)]
    assert.equal(demos.length, 2)
    for (const [, source] of demos) {
      const code = readFileSync(resolve(project, 'src/button/docs', source), 'utf8')
      assert.match(code, /from 'example-ui-vue\/button'/)
      assert.ok(code.includes(locale === 'en-US' ? 'Start' : '起步'))
    }
  }
})

for (const style of ['sfc', 'tsx']) {
  for (const locale of [false, true]) {
    test(`generated ${style} library (locale=${locale}) compiles and packs every public entry`, (t) => {
      const folder = mkdtempSync(resolve(tmpdir(), 'maple-template-build-'))
      t.after(() => rmSync(folder, { recursive: true, force: true }))
      const project = resolve(folder, 'example-ui-vue')
      const generator = new URL('../../packages/cli/lib/node/commands/gen.js', import.meta.url).href
      const generate = spawnSync(
        process.execPath,
        [
          '--input-type=module',
          '-e',
          `import { gen } from ${JSON.stringify(generator)}; await gen(${JSON.stringify({ name: 'example-ui-vue', [style]: true, locale })})`,
        ],
        { cwd: folder, encoding: 'utf8', timeout: 30000 },
      )
      assert.equal(generate.status, 0, generate.stdout + generate.stderr)
      const modules = resolve(project, 'node_modules')
      const uiModules = resolve(root, 'packages/ui/node_modules')
      mkdirSync(modules)
      for (const entry of readdirSync(uiModules)) {
        symlinkSync(resolve(uiModules, entry), resolve(modules, entry))
      }
      // The generated project declares Vite directly for vite/client types.
      if (!existsSync(resolve(modules, 'vite'))) {
        symlinkSync(resolve(root, 'packages/cli/node_modules/vite'), resolve(modules, 'vite'), 'dir')
      }
      const env = {
        ...process.env,
        PATH: [resolve(project, 'node_modules/.bin'), resolve(root, 'node_modules/.bin'), process.env.PATH].join(
          delimiter,
        ),
      }
      const compile = spawnSync(process.execPath, [resolve(root, 'packages/cli/bin/cli.mjs'), 'compile'], {
        cwd: project,
        env,
        encoding: 'utf8',
        timeout: 120000,
      })
      assert.equal(compile.status, 0, compile.stdout + compile.stderr)
      const pkg = JSON.parse(readFileSync(resolve(project, 'package.json'), 'utf8'))
      for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
        for (const version of Object.values(pkg[field] ?? {})) {
          assert.doesNotMatch(version, /^(workspace|catalog):/)
        }
      }
      assert.match(pkg.dependencies['@maple-design/shared-vue'], /^\^\d/)
      assert.match(readFileSync(resolve(project, 'types-generated/global.d.ts'), 'utf8'), /VaButton/)
      for (const field of ['main', 'module', 'typings', 'style']) {
        assert.ok(existsSync(resolve(project, pkg[field])), field)
      }
      const consume = spawnSync(
        process.execPath,
        [
          '-e',
          `const x=require('example-ui-vue'); if(x._ButtonComponent.name!=='VaButton')throw new Error('Invalid component');require('example-ui-vue/button');`,
        ],
        {
          cwd: project,
          env,
          encoding: 'utf8',
          timeout: 30000,
        },
      )
      assert.equal(consume.status, 0, consume.stderr)
      const packed = spawnSync('pnpm', ['pack', '--pack-destination', resolve(folder, 'tarballs')], {
        cwd: project,
        env,
        encoding: 'utf8',
        timeout: 30000,
      })
      assert.equal(packed.status, 0, packed.stderr)
      const archive = resolve(
        folder,
        'tarballs',
        readdirSync(resolve(folder, 'tarballs')).find((file) => file.endsWith('.tgz')),
      )
      const listing = spawnSync('tar', ['-tzf', archive], { encoding: 'utf8' })
      assert.equal(listing.status, 0, listing.stderr)
      const files = new Set(listing.stdout.trim().split('\n'))
      for (const file of [
        'types-generated/index.d.ts',
        'types-generated/index.d.cts',
        'types-generated/global.d.ts',
        'types-generated/global.d.cts',
        'types-generated/button/index.d.ts',
        'types-generated/button/index.d.cts',
        'es/index.js',
        'lib/index.cjs',
        'es/library.css',
        'es/button/index.js',
        'lib/button/index.cjs',
        'es/button/style/index.js',
        'lib/button/style/index.cjs',
      ]) {
        assert.ok(files.has(`package/${file}`), `Missing packed public entry: ${file}`)
      }
    })
  }
}

test('generic entry generation preserves the official UI optional public exports', () => {
  const generator = new URL('../../packages/cli/lib/node/compiler/generateLibraryEntry.js', import.meta.url).href
  const result = spawnSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `import {publicContractExports} from ${JSON.stringify(generator)}; console.log(publicContractExports(['loading','image','upload','hover','form','field-decorator']).join('\u005cn'))`,
    ],
    {
      cwd: resolve(root, 'packages/ui'),
      encoding: 'utf8',
      timeout: 30000,
    },
  )
  assert.equal(result.status, 0, result.stderr)
  for (const token of [
    'vLoading',
    'LoadingDirectiveOptions',
    'imagePreview',
    'useUploader',
    'useHoverOverlay',
    'useFormItem',
    'useFormErrorDescription',
    'fieldLoadingModes',
    'PopupContainer',
  ]) {
    assert.match(result.stdout, new RegExp(`\\b${token}\\b`), token)
  }
})
