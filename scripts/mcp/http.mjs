import { readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { createMcpExpressApp } from '@modelcontextprotocol/sdk/server/express.js'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import { z } from 'zod'
import { loadSnapshot, suffix, versionPattern } from './snapshots.mjs'
import { registerTools } from './tools.mjs'

const allowedOrigins = new Set(['https://maple.show', 'https://www.maple.show'])

export function createHttpApp(directory) {
  const app = createMcpExpressApp({ allowedHosts: ['maple.show', 'www.maple.show', 'localhost', '127.0.0.1', '[::1]'] })
  // Snapshots are immutable. Keep one parsed version in memory across requests.
  let cached
  async function load(version) {
    if (cached?.version === version) {
      return cached.catalog
    }
    try {
      const catalog = await loadSnapshot(join(directory, version + suffix), version)
      cached = { version, catalog }
      return catalog
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new Error('Unavailable Maple version: ' + version + '. Use list_versions.')
      }
      throw error
    }
  }
  app.post('/vue/mcp', async (req, res) => {
    if (req.headers.origin && !allowedOrigins.has(req.headers.origin)) {
      return res.sendStatus(403)
    }
    const server = new McpServer({ name: 'maple-vue', version: '1.0.0' })
    server.registerTool(
      'list_versions',
      { description: 'List available Maple Vue documentation snapshots.' },
      async () => {
        const names = await readdir(directory).catch((error) => {
          if (error.code === 'ENOENT') {
            return []
          }
          throw error
        })
        const versions = names
          .filter((name) => name.endsWith(suffix))
          .map((name) => name.slice(0, -suffix.length))
          .filter((name) => versionPattern.test(name))
          .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))
        return { content: [{ type: 'text', text: versions.join('\n') || 'No published snapshots yet.' }] }
      },
    )
    registerTools(server, load, {
      version: z
        .string()
        .max(128)
        .regex(versionPattern)
        .describe(
          'Exact installed @maple-design/ui-vue version from the project or user. Use list_versions for availability.',
        ),
    })
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true })
    res.on('close', () => {
      void server.close()
    })
    await server.connect(transport)
    await transport.handleRequest(req, res, req.body)
  })
  app.all('/vue/mcp', (_req, res) => res.set('Allow', 'POST').sendStatus(405))
  return app
}
