import { createHttpApp } from './http.mjs'

const app = createHttpApp(process.argv[2] ?? process.env.DATA_DIR ?? '/data')
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4319)
app.listen(port, host, () => console.log(`Maple MCP is listening on ${host}:${port}`))
