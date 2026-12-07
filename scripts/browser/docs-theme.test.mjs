import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, resolve, sep } from 'node:path'
import { after, before, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { navigateWithDiagnostics } from '@sparknest/vuepress-plugins-vue/quality/browser/navigation.mjs'
import { copyProductionSnapshot } from '@sparknest/vuepress-plugins-vue/quality/browser/snapshot.mjs'
import { chromium, devices } from 'playwright'

const root = fileURLToPath(new URL('../../', import.meta.url))
const themes = [
  { label: '默认暗色', value: 'darkTheme', dark: true },
  { label: '默认亮色', value: 'lightTheme', dark: false },
  { label: '枫叶暗色', value: 'mapleDarkTheme', dark: true },
  { label: '枫叶亮色', value: 'mapleLightTheme', dark: false },
  { label: 'Alps 乐道', value: 'alpsLightTheme', dark: false },
  { label: 'Firefly 萤火虫', value: 'fireflyLightTheme', dark: false },
  { label: 'Alps 乐道暗色', value: 'alpsDarkTheme', dark: true },
  { label: 'Firefly 萤火虫暗色', value: 'fireflyDarkTheme', dark: true },
]
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
}

async function pageThemeState(page, dark, width) {
  await page.waitForFunction(() => document.querySelectorAll('.mp-code pre').length >= 4)
  await page.waitForFunction(
    (scheme) => getComputedStyle(document.documentElement).colorScheme === scheme,
    dark ? 'dark' : 'light',
  )
  // Wait for the site's background transition, without a fixed sleep.
  await page.evaluate(() => {
    return Promise.all(
      [document.documentElement, document.body]
        .filter(Boolean)
        .flatMap((element) => element.getAnimations().map((animation) => animation.finished)),
    )
  })
  const state = await page.evaluate(() => ({
    width: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    colorScheme: getComputedStyle(document.documentElement).colorScheme,
    background: getComputedStyle(document.body).backgroundColor,
    code: [...document.querySelectorAll('.mp-code')].slice(0, 4).map((element) => {
      const pre = element.querySelector('pre')
      return {
        text: pre.textContent,
        width: element.clientWidth,
        scrollWidth: element.scrollWidth,
      }
    }),
  }))
  assert.equal(state.width, width)
  assert.ok(state.documentWidth <= state.clientWidth, 'page must fit the phone viewport')
  assert.equal(state.colorScheme, dark ? 'dark' : 'light')
  const background = state.background.match(/\d+/g).slice(0, 3).map(Number)
  assert.equal(background.reduce((sum, channel) => sum + channel, 0) < 384, dark, 'page background follows theme')
  assert.match(state.code[0].text, /console\.log\('Hello Maple UI'\)/)
  assert.match(state.code[1].text, /print\('Hello Maple UI'\)/)
  for (const code of state.code) {
    assert.ok(code.scrollWidth <= code.width, 'code must fit or wrap within its container')
  }
  return state
}

async function sourceState(page) {
  const example = page.locator('.vmi-previewer').first()
  await example.getByTitle('展开或收起源码').click()
  const source = example.locator('.vmi-previewer-sources pre').first()
  await source.waitFor({ state: 'visible' })
  const state = await source.evaluate((element) => ({
    text: element.textContent,
    background: getComputedStyle(element).backgroundColor,
    pageWidth: document.documentElement.scrollWidth,
  }))
  assert.match(state.text, /mp-highlighter-provider/)
  // Copyable demos may not import the site theme API (scripts/quality/demo-language-policy.mjs),
  // so the documentation source exposes the `dark` prop the generated page binds instead of
  // `onThemeChange`, which only the mobile example entry is allowed to use. This helper runs on
  // the documentation surface only.
  assert.match(state.text, /dark\?: boolean/)
  assert.ok(state.pageWidth <= (await page.evaluate(() => document.documentElement.clientWidth)))
  await example.getByTitle('展开或收起源码').click()
  return state
}

// Tests exercise the production site, not mocked highlighter output. A private
// snapshot prevents another build from replacing chunks during a test run.
describe('phone-width documentation theme regression', { timeout: 600_000 }, () => {
  let browser
  let server
  let directory
  let origin

  before(
    async () => {
      await readFile(resolve(root, 'packages/ui/site/zh-CN/components/code/index.html')).catch(() => {
        throw new Error('Build the production docs first: pnpm build:doc')
      })
      directory = await mkdtemp(resolve(tmpdir(), 'maple-docs-theme-'))
      await copyProductionSnapshot(resolve(root, 'packages/ui/site'), directory)
      server = createServer(async (request, response) => {
        const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
        const file = resolve(directory, `.${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`)
        if (!file.startsWith(`${directory}${sep}`)) {
          response.writeHead(403).end()
          return
        }
        try {
          const body = await readFile(file)
          response.writeHead(200, { 'content-type': contentTypes[extname(file)] ?? 'application/octet-stream' })
          response.end(body)
        } catch {
          response.writeHead(404).end()
        }
      })
      await new Promise((resolve, reject) => {
        server.once('error', reject)
        server.listen(0, '127.0.0.1', resolve)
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
      await new Promise((resolve) => server.close(resolve))
    }
    if (directory) {
      await rm(directory, { recursive: true, force: true })
    }
  })

  it('navigates the published component and guide routes in both locales', async () => {
    const context = await browser.newContext(devices['iPhone 13'])
    try {
      const page = await context.newPage()
      for (const [locale, components, tools] of [
        ['zh-CN', '组件', 'AI 与工具'],
        ['en-US', 'Components', 'AI and tools'],
      ]) {
        await page.goto(origin + '/' + locale + '/quickstart/')
        assert.equal(await page.locator('html').getAttribute('lang'), locale)
        for (const [label, path] of [
          [components, 'button'],
          [tools, 'ai'],
        ]) {
          await page.getByRole('button', { name: 'Toggle Navbar' }).tap()
          await page.getByRole('link', { name: label, exact: true }).filter({ visible: true }).tap()
          await page.waitForURL(origin + '/' + locale + '/' + path + '/')
        }
      }
    } finally {
      await context.close()
    }
  })

  for (const surface of ['documentation', 'phone preview']) {
    for (const width of [320, 375, 390]) {
      it(
        `${surface} at ${width}px: rendered examples and theme persistence across reload`,
        { timeout: 120_000 },
        async () => {
          const embedded = surface === 'phone preview'
          const context = await browser.newContext({
            viewport: { width: embedded ? 1280 : width, height: 844 },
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
            const target = async () => {
              if (!embedded) {
                return page
              }
              const phone = page.locator('iframe#mobile')
              await phone.waitFor()
              await phone.evaluate((element, width) => {
                element.style.width = width + 'px'
              }, width)
              const handle = await phone.elementHandle()
              const frame = await handle.contentFrame()
              await frame.waitForURL((url) => url.origin === origin && url.pathname === '/zh-CN/components/code/')
              return frame
            }
            await navigateWithDiagnostics(page, origin + '/zh-CN/components/code/')
            await pageThemeState(await target(), false, width)
            const menu = page.locator('details.docs-select').filter({ has: page.locator('summary[aria-label="主题"]') })
            const openMenu = async () => {
              // Hope hides its navbar when scrolling down to a demo.
              await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
              await menu.locator('summary').click()
            }
            for (const theme of themes) {
              await openMenu()
              await menu.getByRole('button', { name: theme.label, exact: true }).click()
              const view = await target()
              const before = await pageThemeState(view, theme.dark, width)
              assert.equal(await page.evaluate(() => localStorage.getItem('MAPLE_V3_THEME')), theme.value)
              const source = await sourceState(view)
              assert.ok((await view.locator('table').count()) >= 4)
              await page.reload()
              const reloaded = await target()
              assert.deepEqual(await pageThemeState(reloaded, theme.dark, width), before)
              assert.deepEqual(await sourceState(reloaded), source)
              await openMenu()
              assert.equal(
                await menu.getByRole('button', { name: theme.label, exact: true }).getAttribute('aria-pressed'),
                'true',
              )
              await menu.locator('summary').click()
            }
            assert.deepEqual(failures, [])
          } finally {
            await context.close()
          }
        },
      )
    }
  }
})
