import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { Agent, createServer, request } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { duplexPair } from 'node:stream'
// eslint-disable-next-line vitest/no-import-node-test -- This standalone package runs tests with node --test.
import { test } from 'node:test'
import { gzipSync } from 'node:zlib'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { createHttpApp } from './http.mjs'
import { buildSnapshot } from './snapshots.mjs'

// Exercise the HTTP parser and Express middleware without binding a TCP port.
function createTestFetch(t, app) {
  const server = createServer(app)
  const agent = new Agent()
  agent.createConnection = () => {
    const [client, socket] = duplexPair()
    server.emit('connection', socket)
    return client
  }
  t.after(() => agent.destroy())
  return (url, { method, headers, body, signal } = {}) =>
    new Promise((resolve, reject) => {
      const req = request(url, { method, headers: Object.fromEntries(new Headers(headers)), signal, agent }, (res) => {
        const chunks = []
        res.on('data', (chunk) => chunks.push(chunk))
        res.on('error', reject)
        res.on('end', () => {
          const body = res.statusCode === 202 ? null : Buffer.concat(chunks)
          resolve(new Response(body, { status: res.statusCode, headers: res.headers }))
        })
      })
      req.on('error', reject)
      req.end(body)
    })
}

test('one HTTP endpoint serves exact versions, both languages, and newly published snapshots', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'maple-http-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const source = join(root, 'src')
  const demo = join(source, 'shared', '__demos__')
  await mkdir(demo, { recursive: true })
  await mkdir(join(source, 'select', 'docs'), { recursive: true })
  const src = '../../shared/__demos__/demo.vue'
  const practices = join(root, 'docs')
  await mkdir(join(practices, 'practices-examples'), { recursive: true })
  await writeFile(
    join(practices, 'practiceForm.zh-CN.md'),
    '# 分步表单\n\n恢复草稿。\n\n<demo src="./practices-examples/draft.vue"></demo>',
  )
  async function publish(version) {
    await writeFile(join(practices, 'practices-examples', 'draft.vue'), '<template>' + version + '</template>')
    await writeFile(join(demo, 'demo.vue'), version)
    for (const lang of ['zh-CN', 'en-US']) {
      await writeFile(
        join(source, 'select', 'docs', lang + '.md'),
        `# Select\n${lang} ${version}\n<demo src="${src}"></demo>`,
      )
    }
    await writeFile(join(root, version + '.json.gz'), await buildSnapshot(source, version))
  }
  await publish('1.0.0')
  const fetch = createTestFetch(t, createHttpApp(root))
  const client = new Client({ name: 'http-test', version: '1.0.0' })
  const url = new URL('http://127.0.0.1:4319/vue/mcp')
  for (const path of ['/mcp', '/react/mcp']) {
    assert.equal((await fetch(new URL(path, url), { method: 'POST' })).status, 404)
  }
  await client.connect(new StreamableHTTPClientTransport(url, { fetch }))
  t.after(() => client.close())
  const call = (name, args) => client.callTool({ name, arguments: args })
  assert.equal((await call('list_versions', {})).content[0].text, '1.0.0')
  await publish('1.1.0')
  assert.deepEqual((await call('list_versions', {})).content[0].text.split('\n'), ['1.1.0', '1.0.0'])
  for (const version of ['1.1.0', '1.0.0']) {
    const practice = await call('get_practice', { version, practice: 'form' })
    assert.ok(practice.content[1].text.endsWith('https://maple.show/vue/zh-CN/practices/form/'))
    assert.ok(practice.content.some((block) => block.text.endsWith('<template>' + version + '</template>')))
    assert.equal((await call('search_practices', { version, locale: 'en-US' })).isError, true)
    for (const locale of ['zh-CN', 'en-US']) {
      const args = { version, locale, component: 'select' }
      const component = await call('get_component', args)
      assert.ok(component.content[0].text.includes(locale + ' ' + version))
      const website = `https://maple.show/vue/${locale}/components/select/`
      assert.ok(component.content[1].text.endsWith(website))
      const demo = await call('get_demo', { ...args, src })
      assert.equal(demo.content[0].text, version)
      assert.ok(demo.content[1].text.endsWith(website))
    }
  }
  await writeFile(
    join(root, '0.9.0.json.gz'),
    gzipSync(
      JSON.stringify({
        format: 1,
        version: '0.9.0',
        languages: { 'zh-CN': [{ id: 'select', markdown: 'old API' }], 'en-US': [] },
      }),
    ),
  )
  assert.equal((await call('get_component', { version: '0.9.0', component: 'select' })).content[0].text, 'old API')
  assert.match((await call('search_practices', { version: '0.9.0' })).content[0].text, /predates/)
  const theme = JSON.parse(
    (await call('generate_theme_from_seed', { primary: '#eaff68', radius: 'pill' })).content[0].text,
  )
  assert.equal(theme['--mp-sys-color-action-primary'], '#eaff68')
  const missing = await call('get_component', { component: 'select', version: '9.9.9' })
  assert.equal(missing.isError, true)
  assert.match(missing.content[0].text, /Unavailable Maple version: 9\.9\.9\. Use list_versions\./)
  assert.equal((await call('get_component', { component: 'select', version: '../src' })).isError, true)
  assert.equal((await fetch(url, { method: 'POST', headers: { origin: 'https://unrelated.example' } })).status, 403)
  for (const origin of ['https://maple.show', 'https://www.maple.show']) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    })
    assert.equal(response.status, 200)
    assert.equal((await response.json()).result.tools.length, 7)
  }
})
