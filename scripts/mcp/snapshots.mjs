import { readFile, realpath } from 'node:fs/promises'
import { gunzipSync, gzipSync } from 'node:zlib'
import { demoReferences, liveCatalog } from './catalog.mjs'

export const versionPattern =
  /^\d+\.\d+\.\d+(?:-[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?(?:\+[0-9A-Za-z]+(?:[.-][0-9A-Za-z]+)*)?$/
export const suffix = '.json.gz'

export async function buildSnapshot(source, version) {
  if (!versionPattern.test(version)) {
    throw new Error('Expected an exact Maple package version')
  }
  const catalog = liveCatalog(await realpath(source))
  const languages = {}
  const practices = {}
  for (const locale of ['zh-CN', 'en-US']) {
    practices[locale] = await catalog.practices(locale)
    const entries = []
    const ids = new Set()
    for (const page of await catalog.pages(locale)) {
      if (ids.has(page.id)) {
        throw new Error('Duplicate component route: ' + page.route)
      }
      ids.add(page.id)
      const demos = Object.create(null)
      for (const src of new Set(demoReferences(page.markdown))) {
        if (!src.endsWith('.vue')) {
          throw new Error('Expected a Vue demo: ' + src)
        }
        demos[src] = await catalog.readDemo(page, src)
      }
      entries.push({ id: page.id, title: page.title, route: page.route, markdown: page.markdown, demos })
    }
    if (!entries.length) {
      throw new Error('Missing component documentation for ' + locale)
    }
    languages[locale] = entries.sort((a, b) => a.id.localeCompare(b.id, 'en'))
  }
  return gzipSync(JSON.stringify({ format: 1, version, languages, practices }))
}

export async function loadSnapshot(file, version) {
  const data = JSON.parse(gunzipSync(await readFile(file)).toString())
  if (
    data.version !== version ||
    data.format !== 1 ||
    !Array.isArray(data.languages?.['zh-CN']) ||
    !Array.isArray(data.languages?.['en-US'])
  ) {
    throw new Error('Incompatible documentation snapshot: ' + version)
  }
  return {
    practices: (locale) => data.practices?.[locale],
    pages: (locale) => data.languages[locale],
    readDemo: (page, src) => page.demos[src],
  }
}
