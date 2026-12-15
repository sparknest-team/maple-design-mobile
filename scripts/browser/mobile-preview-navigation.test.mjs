import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, resolve, sep } from 'node:path'
import { after, before, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { navigateWithDiagnostics } from '@sparknest/ui-doc-preview-vue/quality/browser/navigation.mjs'
import {
  copyProductionSnapshot,
  productionBase,
  productionPathname,
  readProductionSnapshot,
} from '@sparknest/ui-doc-preview-vue/quality/browser/snapshot.mjs'
import { chromium } from 'playwright'

const root = fileURLToPath(new URL('../../', import.meta.url))
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
}

describe('desktop mobile preview sub-route navigation', { timeout: 180_000 }, () => {
  let browser
  let server
  let directory
  let origin
  let base

  before(
    async () => {
      await readFile(resolve(root, 'packages/ui/site/zh-CN/components/section/index.html')).catch(() => {
        throw new Error('Build the production docs first: pnpm build:doc')
      })
      directory = await mkdtemp(resolve(tmpdir(), 'maple-mobile-preview-nav-'))
      await copyProductionSnapshot(resolve(root, 'packages/ui/site'), directory)
      const bodies = await readProductionSnapshot(directory)
      base = productionBase(directory, bodies)
      server = createServer(async (request, response) => {
        const pathname = productionPathname(request.url, base)
        const file = resolve(directory, `.${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`)
        if (!file.startsWith(`${directory}${sep}`)) {
          response.writeHead(403).end()
          return
        }
        const body = bodies.get(file)
        if (!body) {
          response.writeHead(404).end()
          return
        }
        response.writeHead(200, { 'content-type': contentTypes[extname(file)] ?? 'application/octet-stream' })
        response.end(body)
      })
      await new Promise((resolveListen, reject) => {
        server.once('error', reject)
        server.listen(0, '127.0.0.1', resolveListen)
      })
      origin = `http://127.0.0.1:${server.address().port}`
      browser = await chromium.launch()
    },
    { timeout: 120_000 },
  )

  after(async () => {
    await browser?.close()
    if (server?.listening) {
      server.closeAllConnections()
      await new Promise((resolveClose) => server.close(resolveClose))
    }
    if (directory) {
      await rm(directory, { recursive: true, force: true })
    }
  })

  it('syncs the mobile preview iframe across sub-route changes under the deployed base path', async () => {
    const basePrefix = base.endsWith('/') ? base.slice(0, -1) : base
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      colorScheme: 'light',
    })
    try {
      const page = await context.newPage()
      const failures = []
      page.on('pageerror', (error) => failures.push(error.message))
      page.on('response', (response) => {
        if (response.url().startsWith(origin) && response.status() >= 400) {
          failures.push(`${response.status()}: ${response.url()}`)
        }
      })

      await navigateWithDiagnostics(page, `${origin}${basePrefix}/zh-CN/components/section/`)

      const phone = page.locator('iframe#mobile')
      await phone.waitFor({ state: 'visible' })
      const handle = await phone.elementHandle()
      const frame = await handle.contentFrame()
      assert.ok(frame, 'mobile preview iframe contentFrame must exist')

      await frame.waitForFunction(() => document.querySelector('h1')?.textContent?.includes('Section'))
      assert.equal(new URL(frame.url()).pathname, `${basePrefix}/zh-CN/components/section/`)

      // Switch to another component sub-route and verify the iframe stays within the deployed base
      // and renders the target page instead of matching the not-found route (white screen).
      await page.getByRole('link', { name: 'Button 按钮', exact: true }).click()
      await page.waitForURL(`${origin}${basePrefix}/zh-CN/components/button/`)
      await frame.waitForFunction(() => document.querySelector('h1')?.textContent?.includes('Button'))
      assert.equal(new URL(frame.url()).pathname, `${basePrefix}/zh-CN/components/button/`)
      assert.ok(
        (await frame.locator('.maple-mobile-screen').innerText()).trim().length > 0,
        'mobile preview must render Button content instead of a blank screen',
      )

      // Switch to a second sub-route to ensure repeated navigation keeps working.
      await page.getByRole('link', { name: 'Icon 图标', exact: true }).click()
      await page.waitForURL(`${origin}${basePrefix}/zh-CN/components/icon/`)
      await frame.waitForFunction(() => document.querySelector('h1')?.textContent?.includes('图标'))
      assert.equal(new URL(frame.url()).pathname, `${basePrefix}/zh-CN/components/icon/`)
      assert.ok(
        (await frame.locator('.maple-mobile-screen').innerText()).trim().length > 0,
        'mobile preview must render Icon content instead of a blank screen',
      )

      // Switch back to the original Section route.
      await page.getByRole('link', { name: 'Section 内容分区', exact: true }).click()
      await page.waitForURL(`${origin}${basePrefix}/zh-CN/components/section/`)
      await frame.waitForFunction(() => document.querySelector('h1')?.textContent?.includes('Section'))
      assert.equal(new URL(frame.url()).pathname, `${basePrefix}/zh-CN/components/section/`)

      assert.deepEqual(failures, [])
    } finally {
      await context.close()
    }
  })
})
