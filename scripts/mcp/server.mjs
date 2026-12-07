import { realpath } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { liveCatalog } from './catalog.mjs'
import { registerTools } from './tools.mjs'

const source = await realpath(process.argv[2] ?? fileURLToPath(new URL('../../packages/ui/src/', import.meta.url)))
const server = new McpServer({ name: 'maple-vue', version: '1.0.0' })
registerTools(server, () => liveCatalog(source))
await server.connect(new StdioServerTransport())
