import { createRequire } from 'node:module'

const require = createRequire(new URL('../package.json', import.meta.url))
const typeScriptParser = require('prettier/plugins/typescript').parsers.typescript

function parseSource(source) {
  try {
    return typeScriptParser.parse(source, { filepath: 'source.tsx' })
  } catch {
    return typeScriptParser.parse(source, { filepath: 'source.ts' })
  }
}

function importBindings(node, source) {
  const module = node.source.value
  const type = node.importKind === 'type'
  if (!node.specifiers.length) {
    // ESTree uses an empty specifier array for both bare and empty named imports.
    const clause = source
      .slice(node.range[0], node.source.range[0])
      .replace(/\/\*[\s\S]*?\*\/|\/\/[^\r\n\u2028\u2029]*/g, '')
    return clause.includes('{') ? [{ module, kind: 'empty', type }] : []
  }
  return node.specifiers.map((specifier) => {
    const local = specifier.local.name
    if (specifier.type === 'ImportDefaultSpecifier') {
      return { module, kind: 'default', local, type }
    }
    if (specifier.type === 'ImportNamespaceSpecifier') {
      return { module, kind: 'namespace', local, type }
    }
    return {
      module,
      kind: 'named',
      local,
      imported: specifier.imported.name ?? specifier.imported.value,
      type: type || specifier.importKind === 'type',
    }
  })
}

/** Compare local bound-import aliases independent of formatter ordering.
 * Side-effect imports and every non-import source statement remain strict.
 */
export function normalizeBoundImports(source) {
  if (source.includes('<script')) {
    return source.replace(
      /(<script\b[^>]*>)([\s\S]*?)(<\/script>)/g,
      (_, start, script, end) => start + normalizeBoundImports(script) + end,
    )
  }
  const declarations = []
  const ranges = []
  for (const node of parseSource(source).body) {
    if (node.type !== 'ImportDeclaration') {
      continue
    }
    const bindings = importBindings(node, source)
    if (bindings.length) {
      declarations.push(...bindings)
      ranges.push(node.range)
    }
  }
  declarations.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))
  let body = source
  for (const [start, end] of ranges.reverse()) {
    body = body.slice(0, start) + body.slice(end)
  }
  return JSON.stringify(declarations) + '\n' + body.trim()
}
