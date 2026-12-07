import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { prepareDocsBuild } from '@sparknest/vuepress-plugins-vue/docs-build'
import { docPath } from '../docs/.vuepress/doc-path.mjs'

export function prepareMapleDocs(destination) {
  prepareDocsBuild('maple', process.cwd(), 'public', destination)
  // Keep Markdown download URLs stable while reporting the public VuePress route.
  const files = readdirSync('public').filter(name => /^llms.*\.txt$/.test(name))
  for (const lang of ['zh-CN', 'en-US']) {
    for (const name of readdirSync(join('public/llms', lang))) {
      if (name.endsWith('.md')) {
        files.push(join('llms', lang, name))
      }
    }
  }
  for (const file of files) {
    const path = join('public', file)
    const original = readFileSync(path, 'utf8')
    const content = original.replace(
      /(^.*?\]\(\.\/llms\/[^)]+\.md\): |^\uFEFF?<!-- Source: [^\n]+; page: )\/(zh-CN|en-US)\/([\w-]+)(?= -->|$)/gm,
      (_, prefix, lang, id) => prefix + docPath(lang, id),
    )
    if (content !== original) {
      writeFileSync(path, content)
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  prepareMapleDocs()
}
