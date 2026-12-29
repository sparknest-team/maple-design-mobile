import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
// eslint-disable-next-line vitest/no-import-node-test -- This standalone package runs tests with node --test.
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { buildSnapshot } from './snapshots.mjs'

async function connect(t, ...args) {
  const client = new Client({ name: 'maple-local-check', version: '1.0.0' })
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL('server.mjs', import.meta.url)), ...args],
    }),
  )
  t.after(() => client.close())
  return client
}

test('discover tools and read real Chinese and English Select examples over stdio', async (t) => {
  const client = await connect(t)
  const tools = await client.listTools()
  assert.deepEqual(tools.tools.map((tool) => tool.name).sort(), [
    'generate_theme_from_seed',
    'get_component',
    'get_demo',
    'get_practice',
    'search_components',
    'search_practices',
  ])
  for (const locale of ['zh-CN', 'en-US']) {
    const search = await client.callTool({ name: 'search_components', arguments: { query: 'select', locale } })
    assert.match(search.content[0].text, /^select —/)
    const args = { component: 'select', locale }
    const page = await client.callTool({ name: 'get_component', arguments: args })
    const src = locale === 'zh-CN' ? '../example/demos/standard.vue' : '../example/demos/standard.en-US.vue'
    assert.ok(page.content[0].text.includes(src))
    const demo = await client.callTool({ name: 'get_demo', arguments: { ...args, src } })
    const expected = await readFile(new URL('../../packages/ui/src/select/docs/' + src, import.meta.url), 'utf8')
    assert.equal(demo.content[0].text, expected)
  }
})

test('a connected client sees saved demo edits and updated page references', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'maple-mcp-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const directory = join(root, 'example')
  await mkdir(join(directory, 'docs'), { recursive: true })
  const page = join(directory, 'docs', 'zh-CN.md')
  const markdown = '# Example\n'
  const src = '../demo.vue'
  await writeFile(page, markdown + '<demo src="../demo.vue"></demo>')
  const client = await connect(t, root)
  const demo = () => client.callTool({ name: 'get_demo', arguments: { component: 'example', src } })
  for (const text of ['first edit', 'second edit']) {
    await writeFile(join(directory, 'docs', src), text)
    assert.equal((await demo()).content[0].text, text)
  }
  await writeFile(page, markdown + 'Updated documentation')
  assert.equal((await demo()).isError, true)
  const updated = await client.callTool({ name: 'get_component', arguments: { component: 'example' } })
  assert.equal(updated.content[0].text, markdown + 'Updated documentation')
})

test('discover the official draft workflow and return the entry and every imported local module', async (t) => {
  const client = await connect(t)
  const call = (name, args) => client.callTool({ name, arguments: args })
  const hits = await call('search_practices', { query: '保存草稿' })
  assert.match(hits.content[0].text, /^form — 分步表单页/)
  const all = await call('search_practices', {})
  for (const id of [
    'dashboard',
    'list',
    'card',
    'detail',
    'form',
    'result',
    'alarm',
    'approval',
    'warehouse',
    'strategy',
    'schedule',
  ]) {
    assert.ok(all.content[0].text.includes(id + ' —'))
  }
  const page = await call('get_practice', { practice: 'form' })
  assert.match(page.content[0].text, /保存草稿/)
  assert.ok(page.content[1].text.includes('/zh-CN/practices/form/ → practices-examples/form/basic.vue'))
  for (const path of ['form/basic.vue', 'shared/usePracticeData.js', 'shared/usePracticeNavigation.js']) {
    const name = 'practices-examples/' + path
    const source = await readFile(new URL('../../packages/ui/docs/' + name, import.meta.url), 'utf8')
    assert.ok(page.content.some((block) => block.text === name + '\n\n' + source))
  }
  assert.equal((await call('get_practice', { practice: '../form' })).isError, true)
})

test('English scenario search and detail return the English page and its standalone site demo', async (t) => {
  const client = await connect(t)
  const call = (name, args) => client.callTool({ name, arguments: { locale: 'en-US', ...args } })
  const hits = await call('search_practices', { query: 'draft recovery' })
  assert.match(hits.content[0].text, /^form — Multi-step project form/)
  const all = await call('search_practices', {})
  const docs = new URL('../../packages/ui/docs/', import.meta.url)
  for (const id of [
    'dashboard',
    'list',
    'card',
    'detail',
    'form',
    'result',
    'alarm',
    'approval',
    'warehouse',
    'strategy',
    'schedule',
  ]) {
    assert.ok(all.content[0].text.includes(id + ' —'))
    const { content } = await call('get_practice', { practice: id })
    const path = 'practices-examples/' + id + '/basic.en-US.vue'
    const markdown = await readFile(new URL('practice' + id[0].toUpperCase() + id.slice(1) + '.en-US.md', docs), 'utf8')
    const source = await readFile(new URL(path, docs), 'utf8')
    assert.ok(content[0].text.includes(markdown))
    assert.ok(markdown.includes('./' + path))
    assert.ok(content[1].text.includes(`/en-US/practices/${id}/ → ${path}`))
    assert.deepEqual(
      content.slice(2).map((block) => block.text),
      [path + '\n\n' + source],
    )
    assert.doesNotMatch(source, /from\s+['"]\.|\p{Script=Han}/u)
  }
})

test('surface themes and utilities corner-radius/shape layering in Chinese and English over MCP', async (t) => {
  const client = await connect(t)
  for (const locale of ['zh-CN', 'en-US']) {
    const query = locale === 'zh-CN' ? '圆角与几何形状分层' : 'Corner Radius and Shape Hierarchy'
    const hits = await client.callTool({ name: 'search_components', arguments: { query, locale } })
    assert.match(hits.content[0].text, /^themes —/m)
    const themes = await client.callTool({ name: 'get_component', arguments: { component: 'themes', locale } })
    assert.ok(themes.content[0].text.includes('--mp-button-border-radius'))
    assert.ok(themes.content[0].text.includes('Themes.firefly'))
    const utilities = await client.callTool({ name: 'get_component', arguments: { component: 'utilities', locale } })
    assert.ok(utilities.content[0].text.includes('--mp-sys-radius-'))
    const button = await client.callTool({ name: 'get_component', arguments: { component: 'button', locale } })
    assert.match(button.content[0].text, /\bshape\b/)
    const tokenHits = await client.callTool({
      name: 'search_components',
      arguments: { query: '--mp-sys-popup-border-radius', locale },
    })
    assert.match(tokenHits.content[0].text, /^design-tokens —/m)
    const tokenGuide = await client.callTool({
      name: 'get_component',
      arguments: { component: 'design-tokens', locale },
    })
    assert.ok(tokenGuide.content[0].text.includes('--mp-sys-popup-border-radius'))
    assert.ok(tokenGuide.content[0].text.includes('--mp-internal-'))
  }
  const generated = JSON.parse(
    (await client.callTool({ name: 'generate_theme_from_seed', arguments: { primary: '#2563eb' } })).content[0].text,
  )
  assert.ok('--mp-sys-color-surface-elevated' in generated)
  assert.ok('--mp-sys-recipe-standard-background-mix' in generated)
  assert.ok(!('--mp-color-bg-1' in generated))

  const snapshot = await buildSnapshot(fileURLToPath(new URL('../../packages/ui/src', import.meta.url)), '1.0.0')
  assert.ok(snapshot.byteLength > 0)
})
