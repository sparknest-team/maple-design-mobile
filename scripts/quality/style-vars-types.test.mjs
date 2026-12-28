import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { ScriptTarget } from 'typescript/ast'
import { API, formatDiagnosticsWithColorAndContext, ModuleKind, ModuleResolutionKind } from 'typescript/sync'

const root = fileURLToPath(new URL('../../', import.meta.url))

test('generated style variables support optional and custom values in strict declarations', () => {
  const temp = mkdtempSync(join(tmpdir(), 'maple-style-vars-'))
  try {
    const consumer = join(temp, 'consumer.ts')
    const declaration = resolve(root, 'packages/ui/types/styleVars').replaceAll('\\', '/')
    writeFileSync(
      consumer,
      `import type { StyleVars } from '${declaration}'
      const vars: StyleVars = { '--mp-button-height': '40px', '--mp-sys-option-border-radius': '12px', '--custom': undefined }
      const value: string | undefined = vars['--mp-button-height']
      // @ts-expect-error style values cannot be numbers
      const invalid: StyleVars = { '--mp-button-height': 4 }
      // @ts-expect-error internal tokens are forbidden in public StyleVars
      const forbiddenInternal: StyleVars = { '--mp-internal-button-border-width': '1px' }
      void [value, invalid, forbiddenInternal]
    `,
    )
    using api = new API()
    using program = api.createProgram([consumer], {
      strict: true,
      noEmit: true,
      skipLibCheck: false,
      types: [],
      target: ScriptTarget.ES2022,
      module: ModuleKind.ESNext,
      moduleResolution: ModuleResolutionKind.Bundler,
    })
    const diagnostics = [
      ...program.getSyntacticDiagnostics(),
      ...program.getSemanticDiagnostics(),
      ...program.getConfigFileParsingDiagnostics(),
      ...program.getProgramDiagnostics(),
      ...program.getGlobalDiagnostics(),
    ]
    assert.equal(
      diagnostics.length,
      0,
      formatDiagnosticsWithColorAndContext(diagnostics, {
        getCanonicalFileName: (file) => file,
        getCurrentDirectory: () => root,
        getNewLine: () => '\n',
      }),
    )
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
})
