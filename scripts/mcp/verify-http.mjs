import assert from 'node:assert/strict'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { demoReferences } from './catalog.mjs'

const [url, requestedVersion] = process.argv.slice(2)
if (!url) {
  throw new Error('Usage: node verify-http.mjs <MCP URL> [exact Maple version]')
}
const client = new Client({ name: 'maple-smoke-test', version: '1.0.0' })
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(url)))
  const { tools } = await client.listTools()
  for (const name of [
    'list_versions',
    'search_practices',
    'get_practice',
    'search_components',
    'get_component',
    'get_demo',
  ]) {
    assert.ok(
      tools.some((tool) => tool.name === name),
      'Missing ' + name,
    )
  }
  async function call(name, args) {
    const result = await client.callTool({ name, arguments: args })
    assert.ok(!result.isError, result.content[0].text)
    return result.content[0].text
  }
  const versions = await call('list_versions', {})
  if (!requestedVersion && versions === 'No published snapshots yet.') {
    console.log('MCP connected; waiting for the first published snapshot.')
  } else {
    const version = requestedVersion ?? versions.split('\n')[0]
    assert.ok(versions.split('\n').includes(version), 'Available versions: ' + versions)
    for (const locale of ['zh-CN', 'en-US']) {
      const args = { component: 'select', locale, version }
      const page = await call('get_component', args)
      const [src] = demoReferences(page)
      assert.ok(src, 'Missing Select demo')
      assert.match(await call('get_demo', { ...args, src }), /<template[\s>]/)
      console.log(version, locale, src, 'OK')
    }
  }
} finally {
  await client.close()
}
