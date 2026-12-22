import { resolve } from 'path'
import fse from 'fs-extra'
import { getMapleConfig } from '../config/maple.config.js'
import { SRC_DIR, TYPES_DIR } from '../shared/constant.js'
import { isDir, isMD } from '../shared/fsUtils.js'

const { ensureDirSync, readdirSync, readFileSync, writeFileSync } = fse

export function compileMD(path: string, keys: Set<string>) {
  const content = readFileSync(path, 'utf-8')
  const result = content.match(/`--[\w-]+`/g) ?? []
  result.forEach((key) => {
    const name = key.replace(/`/g, '')
    if (!/^--(?:mp|c)-internal-/.test(name)) {
      keys.add(name)
    }
  })
}

export function compileSystemLess(srcDir: string, keys: Set<string>) {
  const systemLessPath = resolve(srcDir, 'style/theme/system.less')
  if (!fse.existsSync(systemLessPath)) {
    return
  }
  const content = readFileSync(systemLessPath, 'utf-8')
  for (const match of content.matchAll(/(--(?:mp|c)-sys-[\w-]+)\s*:/g)) {
    keys.add(match[1])
  }
}

export function compileDir(path: string, keys: Set<string>, defaultLanguage: 'zh-CN' | 'en-US') {
  const dir = readdirSync(path)

  dir.forEach((filename) => {
    if (filename === '_components') {
      return
    }
    const filePath = resolve(path, filename)

    isDir(filePath) && compileDir(filePath, keys, defaultLanguage)

    if (isMD(filePath) && filename.includes(defaultLanguage)) {
      compileMD(filePath, keys)
    }
  })
}

export async function compileStyleVars() {
  ensureDirSync(TYPES_DIR)

  const { defaultLanguage, namespace = 'mp' } = await getMapleConfig()

  const keys = new Set<string>()

  compileSystemLess(SRC_DIR, keys)
  compileDir(SRC_DIR, keys, defaultLanguage)

  const assistanceType = `type RemoveTwoDashes<T extends string> = T extends \`--$\{infer Rest}\` ? Rest : T

type CamelCase<S extends string> =
  S extends \`$\{infer P1}-$\{infer P2}\`
    ? \`$\{P1}$\{CamelCase<Capitalize<P2>>}\`
    : S

type FormatStyleVars<T> = {
  [K in keyof T as  CamelCase<RemoveTwoDashes<K & string>>]?: T[K];
} & T`

  let baseStyleVars = [...keys].sort().reduce((template, key: string) => {
    template += `  '${key}'?: string\n`
    return template
  }, '\n\ninterface BaseStyleVars {\n')

  baseStyleVars += `  [key: \`--${namespace}-internal-\${string}\`]: never\n`
  baseStyleVars += `  [key: \`${namespace}Internal\${Capitalize<string>}\`]: never\n`
  baseStyleVars += '  [key: PropertyKey]: string | undefined\n}\n'

  writeFileSync(
    resolve(TYPES_DIR, 'styleVars.d.ts'),
    `${assistanceType}${baseStyleVars}
export interface StyleVars extends FormatStyleVars<BaseStyleVars> {}`,
  )
}
