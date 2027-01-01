import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  getChildren,
  isCallExpression,
  isExportDeclaration,
  isExternalModuleReference,
  isIdentifier,
  isImportDeclaration,
  isImportTypeNode,
  isLiteralTypeNode,
  isStringLiteral,
  SyntaxKind,
} from 'typescript/ast'
import { createFileSystem } from 'typescript/fs'
import { API, ScriptKind } from 'typescript/sync'

const framework = 'vue'
const internalScope = /^@(cedar-design|maple-design|sparknest)\//
const frameworkNeutralInternalPackages = new Set(['@sparknest/map-core'])
const opposite =
  framework === 'vue'
    ? /^(react(?:-dom)?(?:\/|$)|@types\/react(?:-dom)?(?:\/|$)|@vitejs\/plugin-react(?:-|$))/
    : /^(vue(?:-router|press)?(?:\/|$)|@vue(?:use)?\/|@types\/vue(?:\/|$)|@vitejs\/plugin-vue(?:-|$)|@vuepress\/|unplugin-vue-components(?:\/|$))/
const skipped = new Set([
  'node_modules',
  '.git',
  '.maple',
  '.cache',
  '.cache-build',
  '.temp',
  '.temp-build',
  '.vite',
  '.pnpm-store',
  'dist',
  'es',
  'lib',
  'umd',
  'types',
  'types-generated',
  'coverage',
  'artifacts',
  'highlight',
])
const dependencyFields = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']
const packageName = (name) => (internalScope.test(name) ? name.split('/').slice(0, 2).join('/') : name)
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))

export function validatePackageName(name, where) {
  if (typeof name !== 'string' || !name.endsWith(`-${framework}`)) {
    throw new Error(`${where}: package name must identify ${framework}: ${name}`)
  }
}
export function validateDependency(name, where) {
  if (opposite.test(name)) {
    throw new Error(`${where}: cross-framework dependency ${name}`)
  }
  const pkgName = packageName(name)
  if (
    internalScope.test(name) &&
    !frameworkNeutralInternalPackages.has(pkgName) &&
    !pkgName.endsWith(`-${framework}`)
  ) {
    throw new Error(`${where}: internal dependency must end in -${framework}: ${name}`)
  }
  if (/^@(?:cedarjs|maplejs|cedar|maple)\//.test(name) || name === '@bfehub/vuepress-plugin-code-block') {
    throw new Error(`${where}: obsolete package reference ${name}`)
  }
}
function validateFrameworkReference(value, where) {
  const other =
    framework === 'react'
      ? /(?:^|\/)(?:design-ui|cedar-design-web|maple-design-mobile)(?:\/|$)/
      : /(?:^|\/)(?:design-ui-react|cedar-design-web-react|maple-design-mobile-react)(?:\/|$)/
  if (other.test(value)) {
    throw new Error(`${where}: cross-framework repository reference ${value}`)
  }
}
const allowedLocaleBarrelImporters = new Set([
  'packages/ui/src/index.ts',
  'packages/ui/src/maple-vue.ts',
  'packages/ui/src/locale/index.ts',
])
const nonDefaultLocalePattern = /^packages\/ui\/src\/locale\/(?:en-US|fa-IR|ja-JP|zh-TW|zh-HK)$/i
const packageNonDefaultLocalePattern =
  /^@(?:maple-design|cedar-design)\/ui-(?:vue|react)\/locale(?:$|\/index$|\/(?:en-US|fa-IR|ja-JP|zh-TW|zh-HK)$)/i
export function validateLocaleBoundary(specifier, file, root) {
  const normalizedFile = relative(root, file).replaceAll('\\', '/')
  if (!normalizedFile.startsWith('packages/ui/src/')) {
    return
  }
  const segments = normalizedFile.split('/')
  if (segments.some((seg) => seg === '__tests__' || seg === 'example' || seg === '__demos__' || seg === 'docs')) {
    return
  }
  if (allowedLocaleBarrelImporters.has(normalizedFile)) {
    return
  }
  if (packageNonDefaultLocalePattern.test(specifier)) {
    throw new Error(
      `${normalizedFile}: component source must not import locale barrel or non-default locale pack (${specifier})`,
    )
  }
  if (!specifier.startsWith('.')) {
    return
  }
  const resolvedTarget = relative(root, resolve(dirname(file), specifier))
    .replaceAll('\\', '/')
    .replace(/(?:\.d\.ts|\.[cm]?[jt]sx?)$/, '')
  if (resolvedTarget === 'packages/ui/src/locale' || resolvedTarget === 'packages/ui/src/locale/index') {
    throw new Error(
      `${normalizedFile}: component source must not import locale/index (${specifier}); use locale/runtime, locale/state, or locale/types`,
    )
  }
  if (nonDefaultLocalePattern.test(resolvedTarget)) {
    if (normalizedFile === 'packages/ui/src/locale/zh-HK.ts' && resolvedTarget === 'packages/ui/src/locale/zh-TW') {
      return
    }
    throw new Error(`${normalizedFile}: component source must not import non-zh-CN locale pack (${specifier})`)
  }
}
function excluded(root, folder) {
  const path = relative(root, folder).replaceAll('\\', '/')
  return /^(?:release|audits\/evidence)(?:\/|$)/.test(path) || /^packages\/ui\/site(?:\/|$)/.test(path)
}
function filesIn(root, visit) {
  function walk(folder) {
    if (excluded(root, folder)) {
      return
    }
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const file = resolve(folder, entry.name)
      if (entry.isDirectory()) {
        if (!skipped.has(entry.name)) {
          walk(file)
        }
      } else if (entry.isFile()) {
        visit(file)
      }
    }
  }
  walk(root)
}
function validateLocalReference(name, specifier, file) {
  if (!/^(link|file):/.test(specifier)) {
    return
  }
  const target = resolve(dirname(file), specifier.replace(/^(link|file):/, ''), 'package.json')
  if (!existsSync(target)) {
    throw new Error(`Missing linked package: ${target}`)
  }
  const targetName = readJson(target).name
  if (targetName !== name) {
    throw new Error(`Linked package name mismatch: ${name} -> ${targetName}`)
  }
  validateDependency(targetName, file)
}
function loadParserDependency(name, root) {
  let ownRoot = dirname(fileURLToPath(import.meta.url))
  while (!existsSync(resolve(ownRoot, 'package.json')) && dirname(ownRoot) !== ownRoot) {
    ownRoot = dirname(ownRoot)
  }
  for (const candidate of [
    resolve(root, 'package.json'),
    resolve(ownRoot, 'package.json'),
    resolve(ownRoot, 'packages/ui-build/package.json'),
    resolve(ownRoot, 'packages/ui/package.json'),
  ]) {
    try {
      return createRequire(candidate)(name)
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') {
        throw error
      }
    }
  }
  throw new Error(`Install repository dependencies before package checks: missing ${name}`)
}
function sourceImports(file, text, api, root) {
  let scripts = [{ content: text, kind: /\.[jt]sx$/.test(file) ? ScriptKind.TSX : ScriptKind.TS }]
  if (file.endsWith('.vue')) {
    if (framework !== 'vue') {
      throw new Error(`${file}: cross-framework Vue source file`)
    }
    const { descriptor, errors } = loadParserDependency('vue/compiler-sfc', root).parse(text, { filename: file })
    if (errors.length) {
      throw new Error(`${file}: invalid Vue source: ${errors[0]}`)
    }
    scripts = [descriptor.script, descriptor.scriptSetup].filter(Boolean).map((script) => ({
      content: script.content,
      kind: /^(?:t|j)sx$/.test(script.lang ?? '') ? ScriptKind.TSX : ScriptKind.TS,
    }))
    if (descriptor.script?.src) {
      scripts.push({ content: `import ${JSON.stringify(descriptor.script.src)}`, kind: ScriptKind.TS })
    }
  }
  const imports = []
  for (const script of scripts) {
    const extension = script.kind === ScriptKind.TSX ? 'tsx' : 'ts'
    const filename = `${file}.${extension}`
    using snapshot = api.createSnapshot({
      fileSystem: createFileSystem([[filename, script.content]]),
      createPrograms: [{ rootFiles: [filename], compilerOptions: { noLib: true, noResolve: true, types: [] } }],
    })
    const [program] = snapshot.operation.createdPrograms
    const [diagnostic] = program.getSyntacticDiagnostics()
    if (diagnostic) {
      throw new Error(`${file}: source syntax error: ${diagnostic.text}`)
    }
    function visit(node) {
      if (
        (isImportDeclaration(node) || isExportDeclaration(node)) &&
        node.moduleSpecifier &&
        isStringLiteral(node.moduleSpecifier)
      ) {
        imports.push(node.moduleSpecifier.text)
      }
      if (isImportTypeNode(node) && isLiteralTypeNode(node.argument) && isStringLiteral(node.argument.literal)) {
        imports.push(node.argument.literal.text)
      }
      if (
        isCallExpression(node) &&
        (node.expression.kind === SyntaxKind.ImportKeyword ||
          (isIdentifier(node.expression) && node.expression.text === 'require')) &&
        node.arguments[0] &&
        isStringLiteral(node.arguments[0])
      ) {
        imports.push(node.arguments[0].text)
      }
      if (isExternalModuleReference(node) && isStringLiteral(node.expression)) {
        imports.push(node.expression.text)
      }
      getChildren(node).forEach(visit)
    }
    visit(program.getSourceFile(filename))
  }
  return imports
}
function workspaceClassifier(root) {
  const configFile = resolve(root, 'pnpm-workspace.yaml')
  const patterns = existsSync(configFile)
    ? loadParserDependency('yaml', root).parse(readFileSync(configFile, 'utf8')).packages
    : ['packages/*']
  if (!Array.isArray(patterns) || patterns.some((pattern) => typeof pattern !== 'string')) {
    throw new Error('pnpm-workspace.yaml must declare package patterns as strings')
  }
  const match = loadParserDependency('picomatch', root)
  const included = patterns.filter((pattern) => !pattern.startsWith('!'))
  const excluded = patterns.filter((pattern) => pattern.startsWith('!')).map((pattern) => pattern.slice(1))
  return (label) => {
    if (label === 'package.json') {
      return true
    }
    const directory = label.slice(0, -'/package.json'.length)
    return (
      included.some((pattern) => match.isMatch(directory, pattern, { dot: true })) &&
      !excluded.some((pattern) => match.isMatch(directory, pattern, { dot: true }))
    )
  }
}
export function auditPackages(root) {
  root = resolve(root)
  const rootManifest = readJson(resolve(root, 'package.json'))
  const templates =
    rootManifest.name === '@maple-design/workspace-vue'
      ? {
          'packages/cli/template/generators/base/package.json': 'maple-library-template-vue',
        }
      : {}
  const manifests = []
  filesIn(root, (file) => {
    if (file.endsWith('/package.json')) {
      manifests.push({ file, label: relative(root, file).replaceAll('\\', '/'), pkg: readJson(file) })
    }
  })
  const isWorkspace = workspaceClassifier(root)
  const names = new Set()
  const workspaceNames = new Set(manifests.filter(({ label }) => isWorkspace(label)).map(({ pkg }) => pkg.name))
  for (const { file, label, pkg } of manifests) {
    const workspace = isWorkspace(label)
    const privateMcpService =
      label === 'scripts/mcp/package.json' && pkg.name === '@maple-design/local-mcp-vue' && pkg.private === true
    if (!workspace && !privateMcpService && !(label in templates)) {
      throw new Error(`Unclassified package.json: ${label}; internal source modules must not contain package manifests`)
    }
    if (/^packages\/(?:cedar|maple)-/.test(label)) {
      throw new Error(`Branded package directory: ${label}`)
    }
    if (workspace && label.startsWith('tests/vue-compat/') && pkg.private !== true) {
      throw new Error(`${label}: compatibility fixture must be private`)
    }
    validatePackageName(pkg.name, label)
    if (names.has(pkg.name)) {
      throw new Error(`Duplicate package name: ${pkg.name}`)
    }
    names.add(pkg.name)
    if (label in templates && pkg.name !== templates[label]) {
      throw new Error(`Template name mismatch: ${label}: expected ${templates[label]}`)
    }
    for (const field of dependencyFields) {
      for (const [name, specifier] of Object.entries(pkg[field] ?? {})) {
        if (label in templates && specifier.startsWith('catalog:')) {
          throw new Error(`${label}: project template leaks a local dependency ${name}: ${specifier}`)
        }
        const alias = /^npm:(@[^/]+\/[^@/]+|[^@/]+)(?:@|$)/.exec(specifier)?.[1]
        if (name === pkg.name || alias === pkg.name) {
          throw new Error(`${label}: package depends on itself via ${field}: ${name}`)
        }
        validateDependency(name, `${label}#${field}`)
        if (alias) {
          validateDependency(alias, `${label}#${field} alias`)
        }
        if (specifier.startsWith('workspace:') && !workspaceNames.has(name)) {
          throw new Error(`${label}: missing workspace package ${name}`)
        }
        if (internalScope.test(name)) {
          validateLocalReference(name, specifier, file)
        }
      }
    }
    for (const [name, specifier] of Object.entries(pkg.pnpm?.overrides ?? {})) {
      if (internalScope.test(name)) {
        validateDependency(name, `${label}#pnpm.overrides`)
        validateLocalReference(name, specifier, file)
      }
    }
    for (const [name, target] of Object.entries(
      typeof pkg.bin === 'string' ? { [pkg.name]: pkg.bin } : (pkg.bin ?? {}),
    )) {
      if (!existsSync(resolve(dirname(file), target))) {
        throw new Error(`${label}: missing executable ${name}: ${target}`)
      }
    }
    for (const field of ['repository', 'bugs']) {
      if (/https?:\/\/xxx(?:\/|$)/.test(JSON.stringify(pkg[field] ?? ''))) {
        throw new Error(`${label}: placeholder ${field} URL`)
      }
    }
    for (const [name, command] of Object.entries(pkg.scripts ?? {})) {
      validateFrameworkReference(command, `${label}#scripts.${name}`)
      for (const match of command.matchAll(/@(?:cedar-design|maple-design|sparknest)\/[\w.-]+/g)) {
        validateDependency(match[0], `${label}#scripts.${name}`)
      }
    }
  }
  for (const label of Object.keys(templates)) {
    if (!manifests.some((item) => item.label === label)) {
      throw new Error(`Missing project template: ${label}`)
    }
  }
  if ('packages/cli/template/generators/base/package.json' in templates) {
    for (const file of ['ui-build.config.mjs', 'tsconfig.declaration.json']) {
      const path = `packages/cli/template/generators/base/${file}`
      if (!existsSync(resolve(root, path))) {
        throw new Error(`Missing template compiler config: ${path}`)
      }
    }
  }
  let sourceCount = 0
  using api = new API()
  filesIn(root, (file) => {
    const label = relative(root, file)
    if (
      !/\.(?:[cm]?[jt]sx?|vue)$/.test(file) ||
      /\.(?:test|spec)\./.test(file) ||
      label.split(/[\\/]/).includes('__tests__')
    ) {
      return
    }
    sourceCount++
    for (const specifier of sourceImports(file, readFileSync(file, 'utf8'), api, root)) {
      validateDependency(specifier, label)
      validateFrameworkReference(specifier, label)
      validateLocaleBoundary(specifier, file, root)
    }
  })
  const result = { packages: workspaceNames.size, templates: Object.keys(templates).length, sourceCount }
  console.log(
    `${framework}: ${result.packages} workspace manifests, ${result.templates} templates and ${sourceCount} authored modules passed package boundaries`,
  )
  return result
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  auditPackages(process.argv[2] ?? process.cwd())
}
