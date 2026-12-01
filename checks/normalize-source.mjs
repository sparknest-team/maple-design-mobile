import { createRequire } from 'node:module'
import { normalizeBoundImports } from './normalize-bound-imports.mjs'

const require = createRequire(new URL('../packages/ui/package.json', import.meta.url))
const prettier = require('prettier')
const babelTypeScriptParser = require('prettier/plugins/babel').parsers['babel-ts']
const typeScriptParser = require('prettier/plugins/typescript').parsers.typescript
const { printers } = require('prettier/plugins/estree')
const { parse } = require('vue/compiler-sfc')

/** Preserve SFC structure and expressions while canonicalizing formatter and import grouping. */
export async function normalizeVueSource(source) {
  // Retain types and literal whitespace while canonicalizing script braces.
  const { descriptor, errors } = parse(source)
  if (errors.length) {
    throw new Error(`Cannot compare invalid Vue source: ${errors.join(', ')}`)
  }
  const edits = []
  for (const block of [descriptor.script, descriptor.scriptSetup].filter(Boolean)) {
    edits.push({
      start: block.loc.start.offset,
      end: block.loc.end.offset,
      text: await formatTypeScript(block.content),
    })
  }
  const visit = (node) => {
    if (node.type === 1) {
      const reference = node.props.find((prop) => prop.type === 6 && prop.name === 'ref')
      // A static ref has no expression-order effect. Preserve spread/ref binding
      // order, where moving it could change which ref Vue receives.
      const ordered = node.props.some(
        (prop) =>
          prop.type === 7 && prop.name === 'bind' && (!prop.arg || !prop.arg.isStatic || prop.arg.content === 'ref'),
      )
      if (reference && node.props[0] !== reference && !ordered) {
        edits.push({
          start: node.props[0].loc.start.offset,
          end: node.props.at(-1).loc.end.offset,
          text: [reference, ...node.props.filter((prop) => prop !== reference)]
            .map((prop) => prop.loc.source)
            .join(' '),
        })
      }
    }
    for (const child of node.children ?? []) {
      visit(child)
    }
  }
  if (descriptor.template?.ast) {
    visit(descriptor.template.ast)
  }
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    source = source.slice(0, edit.start) + edit.text + source.slice(edit.end)
  }
  const formatted = await prettier.format(source, {
    parser: 'vue',
    singleQuote: true,
    semi: false,
    printWidth: 100,
    objectWrap: 'collapse',
  })
  return descriptor.script || descriptor.scriptSetup ? normalizeBoundImports(formatted) : '[]\n' + formatted.trim()
}

const typeScriptFormat = {
  singleQuote: true,
  semi: false,
  printWidth: 100,
  objectWrap: 'collapse',
}

function wrapSingleStatements(node) {
  for (const value of Object.values(node)) {
    const children = Array.isArray(value) ? value : [value]
    for (const child of children) {
      if (typeof child?.type === 'string') {
        wrapSingleStatements(child)
      }
    }
  }

  const keys =
    node.type === 'IfStatement'
      ? ['consequent', 'alternate']
      : ['ForStatement', 'ForOfStatement', 'ForInStatement'].includes(node.type)
        ? ['body']
        : []
  for (const key of keys) {
    const statement = node[key]
    if (statement && statement.type !== 'BlockStatement') {
      node[key] = { type: 'BlockStatement', body: [statement], range: statement.range }
    }
  }
}

const normalizationPlugin = {
  parsers: {
    'ts-normalized': {
      ...typeScriptParser,
      parse(source, options) {
        const ast = typeScriptParser.parse(source, options)
        ast.comments = []
        wrapSingleStatements(ast)
        return ast
      },
    },
  },
  printers,
}

function inferTypeScriptFilepath(source) {
  for (const filepath of ['source.tsx', 'source.ts']) {
    try {
      babelTypeScriptParser.parse(source, { filepath })
      // Babel can accept JSX even for .ts. Use the TS parser to enforce the mode.
      typeScriptParser.parse(source, { filepath })
      return filepath
    } catch {
      continue
    }
  }
  throw new Error('Cannot compare invalid TypeScript source')
}

async function formatTypeScript(source) {
  const filepath = inferTypeScriptFilepath(source)
  const printed = await prettier.format(source, {
    ...typeScriptFormat,
    parser: 'ts-normalized',
    filepath,
    plugins: [normalizationPlugin],
  })
  return prettier.format(printed, { ...typeScriptFormat, parser: 'typescript', filepath })
}

/** Canonicalize formatter-only differences; retain literals, operators and control flow. */
export async function normalizeTypeScript(source) {
  const formatted = await formatTypeScript(source)
  return normalizeBoundImports(formatted)
}

export async function normalizeLessSource(source) {
  return await prettier.format(source, { parser: 'less', singleQuote: true, printWidth: 100 })
}
