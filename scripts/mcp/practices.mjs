import { glob, readFile, realpath } from 'node:fs/promises'
import { dirname, relative, resolve, sep } from 'node:path'

// Only authored pages that show a public business demo become recommendations.
export async function readPractices(docs, locale, demoReferences) {
  const pattern = `practice[A-Z]*.${locale}.md`
  const pages = []
  const files = Object.create(null)
  for await (const path of glob(pattern, { cwd: docs })) {
    const markdown = await readFile(resolve(docs, path), 'utf8')
    const refs = demoReferences(markdown)
    if (!refs.length) {
      continue
    }
    const [slug] = path.split('.')
    const id = slug.slice('practice'.length).toLowerCase()
    const route = `/${locale}/practices/${id}/`
    const title = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? id
    const summary =
      markdown
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .find((p) => p && !/^[#<[]/.test(p)) ?? ''
    const entries = []
    const needed = new Set()
    async function collect(file) {
      const actual = await realpath(file)
      const key = relative(docs, actual).split(sep).join('/')
      if (!/^practices-examples\/.+\.(?:vue|[cm]?[jt]s|css|less)$/.test(key)) {
        throw new Error('Unsupported practice source in ' + route + ': ' + key)
      }
      if (needed.has(key)) {
        return key
      }
      needed.add(key)
      const code = (files[key] ??= await readFile(actual, 'utf8'))
      // Follow local module imports (including re-exports) and SFC external blocks.
      const imports = code.matchAll(
        /(?:\bfrom\s*|\bimport\s*(?:\(\s*)?|<(?:script|style|template)\b[^>]*?\bsrc\s*=\s*)["'](\.{1,2}\/[^"']+)["']/g,
      )
      for (const [, specifier] of imports) {
        await collect(resolve(dirname(actual), specifier))
      }
      return key
    }
    for (const ref of refs) {
      entries.push(await collect(resolve(docs, dirname(path), ref)))
    }
    if (pages.some((p) => p.id === id)) {
      throw new Error('Duplicate practice route: ' + route)
    }
    pages.push({ id, route, title, summary, markdown, entries, files: [...needed] })
  }
  return { pages: pages.sort((a, b) => a.id.localeCompare(b.id)), files }
}

export function findPractices(pages, query, locale) {
  const term = query.toLowerCase().trim()
  if (!term) {
    return pages
  }
  const words = Array.from(new Intl.Segmenter(locale, { granularity: 'word' }).segment(term))
    .filter((w) => w.isWordLike && w.segment.length > 1)
    .map((w) => w.segment)
  return pages
    .map((page) => {
      const heading = [page.id, page.title, page.summary].join(' ').toLowerCase()
      const body = page.markdown.split('## 实现与边界')[0].toLowerCase()
      let score = heading.includes(term) ? 10 : 0
      for (const word of new Set([term, ...words])) {
        if (heading.includes(word)) {
          score += 4
        } else if (body.includes(word)) {
          score += 2
        }
      }
      return { page, score }
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.page)
}
