import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { x } from 'tinyexec'
import { SITE_OUTPUT_PATH } from '../shared/constant.js'

const findDocsConfig = () =>
  ['mts', 'ts', 'mjs', 'js'].map((ext) => `vite.docs.config.${ext}`).find((file) => existsSync(resolve(file)))

async function runViteDocs(command: 'dev' | 'build', options: string[] = []) {
  const configFile = findDocsConfig()
  if (!configFile) {
    throw new Error(
      'Expected a Vite docs config at vite.docs.config.{mts,ts,mjs,js}. Run this command from the documentation project.',
    )
  }
  const require = createRequire(resolve('package.json'))
  const viteBin = require.resolve('vite/bin/vite.js')
  const args =
    command === 'build'
      ? [viteBin, 'build', '--config', configFile, '--outDir', SITE_OUTPUT_PATH, ...options]
      : [viteBin, '--config', configFile, ...options]
  await x(process.execPath, args, {
    nodeOptions: { stdio: 'inherit' },
    throwOnError: true,
  })
}

export function dev({ force = false }: { force?: boolean } = {}) {
  return runViteDocs('dev', force ? ['--force'] : [])
}

export function build() {
  return runViteDocs('build')
}
