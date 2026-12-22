import { existsSync } from 'node:fs'
import { glob, readFile, realpath } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { readPractices } from './practices.mjs'

export function demoReferences(markdown) {
  const references = []
  let fence
  for (const line of markdown.split(/\r?\n/)) {
    if (fence) {
      if (new RegExp(`^ {0,3}${fence.marker[0]}{${fence.marker.length},}\\s*$`).test(line)) {
        fence = undefined
      } else if (fence.demo && line.trim()) {
        references.push(line.trim())
      }
      continue
    }
    const opening = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
    if (opening) {
      fence = { marker: opening[1], demo: opening[2].trim() === 'demo' }
      continue
    }
    const tag = /^ {0,3}<demo\b[^>]*?\ssrc\s*=\s*(["'])(.*?)\1/i.exec(line)
    if (tag) {
      references.push(tag[2])
    }
  }
  return references
}

export function liveCatalog(source) {
  const docsRoot = resolve(source, '../docs')

  async function readWithin(base, path, label) {
    const baseTarget = await realpath(base)
    const target = await realpath(path)
    const rel = relative(baseTarget, target)
    if (rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
      throw new Error(`Outside Maple ${label} tree`)
    }
    return readFile(target, 'utf8')
  }

  function readSource(path) {
    return readWithin(source, path, 'source')
  }

  async function pages(language) {
    const docs = []
    for await (const path of glob(`*/docs/${language}.md`, { cwd: source })) {
      const file = resolve(source, path)
      const markdown = await readSource(file)
      const [id] = path.split(sep)
      const route = `/${language}/components/${id}/`
      const title = markdown.match(/^#\s+(.+)$/m)?.[1] ?? id
      docs.push({ id, title, file, route, markdown })
    }
    const tokenGuide = resolve(docsRoot, `designTokens.${language}.md`)
    if (existsSync(tokenGuide)) {
      const markdown = await readWithin(docsRoot, tokenGuide, 'docs')
      const title = markdown.match(/^#\s+(.+)$/m)?.[1] ?? 'design-tokens'
      docs.push({
        id: 'design-tokens',
        title,
        file: tokenGuide,
        route: `/${language}/guide/design-tokens/`,
        markdown,
      })
    }
    return docs
  }

  return {
    pages,
    practices: (locale) => readPractices(docsRoot, locale, demoReferences),
    readDemo: (page, src) => readSource(resolve(dirname(page.file), src)),
  }
}
