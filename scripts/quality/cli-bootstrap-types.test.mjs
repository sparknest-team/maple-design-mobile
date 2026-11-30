import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { serverFS } from 'typescript/fs'
import { API, formatDiagnosticsWithColorAndContext } from 'typescript/sync'

const cliRoot = fileURLToPath(new URL('../../packages/cli/', import.meta.url))
function compileWithoutUIArtifacts(configName, emit = false) {
  const configPath = resolve(cliRoot, configName)
  const isUIArtifact = (file) =>
    /\/(?:ui|@maple-design\/ui-vue)\/(?:types-generated|types|es|lib)(?:\/|$)/.test(file.replaceAll('\\', '/'))
  // Model an installed workspace before its UI package has been built.
  using api = new API({
    cwd: cliRoot,
    fs: {
      fileExists: (file) => (isUIArtifact(file) ? false : serverFS.useOS),
      directoryExists: (file) => (isUIArtifact(file) ? false : serverFS.useOS),
      getAccessibleEntries: serverFS.useOS,
      realpath: serverFS.useOS,
      stat: serverFS.useOS,
      writeFile: serverFS.noop,
      removeFile: serverFS.noop,
      readFile: (file) => (isUIArtifact(file) ? undefined : serverFS.useOS),
    },
  })
  const config = api.readConfigFile(configPath)
  assert.equal(config.error, undefined)
  const parsed = api.parseJsonConfigFileContent(config.config, { configFileName: configPath })
  assert.deepEqual(parsed.errors, [])
  using program = api.createProgram(parsed.fileNames, { ...parsed.options, noEmit: !emit })
  const diagnostics = [
    ...program.getSyntacticDiagnostics(),
    ...program.getSemanticDiagnostics(),
    ...program.getConfigFileParsingDiagnostics(),
    ...program.getProgramDiagnostics(),
    ...program.getGlobalDiagnostics(),
  ]
  const outputs = new Map()
  if (emit) {
    const result = program.emitToString()
    diagnostics.push(...result.diagnostics)
    for (const [file, output] of result.outputFiles) {
      outputs.set(file.replaceAll('\\', '/'), output.text)
    }
  }
  return { sourceFiles: program.getSourceFileNames(), diagnostics, outputs }
}

test('Node CLI compiles and emits its public entry before UI artifacts exist', () => {
  const { sourceFiles, diagnostics, outputs } = compileWithoutUIArtifacts('tsconfig.node.json', true)
  assert.equal(
    diagnostics.length,
    0,
    formatDiagnosticsWithColorAndContext(diagnostics, {
      getCurrentDirectory: () => cliRoot,
      getCanonicalFileName: (file) => file,
      getNewLine: () => '\n',
    }),
  )
  assert.ok(outputs.has(resolve(cliRoot, 'lib/node/bin.js')))
  assert.ok(outputs.has(resolve(cliRoot, 'lib/node/index.d.ts')))
  assert.ok(!sourceFiles.some((file) => file.includes('/cli/src/client/')))
  assert.ok(![...outputs.keys()].some((file) => file.includes('/lib/client/')))
})

test('full CLI build still type-checks the browser client against real UI declarations', () => {
  const { sourceFiles, diagnostics } = compileWithoutUIArtifacts('tsconfig.json')
  assert.ok(sourceFiles.some((file) => file.endsWith('/cli/src/client/index.ts')))
  assert.ok(
    diagnostics.some(
      (diagnostic) =>
        diagnostic.code === 2307 &&
        diagnostic.fileName?.endsWith('/cli/src/client/index.ts') &&
        diagnostic.text.includes('@maple-design/ui-vue'),
    ),
    'the full build must require the real UI declarations instead of an ambient any shim',
  )
})
