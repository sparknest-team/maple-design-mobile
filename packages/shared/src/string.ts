export function camelize(value: string): string {
  return value
    .replace(/-(\w)/g, (_, character: string) => character.toUpperCase())
    .replace(/^./, (character) => character.toLowerCase())
}

export function kebabCase(value: string): string {
  return value
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .split(' ')
    .join('-')
    .toLowerCase()
}

// Keep the Pascal export standalone (inlined camelize) so that bundlers can tree-shake
// `camelize` out of icon-only entry points — see scripts/quality/icon-bundle.test.mjs.
export function pascalCase(value: string): string {
  const first = value.charAt(0)
  return value
    .replace(/-(\w)/g, (_, character: string) => character.toUpperCase())
    .replace(/^./, (character) => character.toLowerCase())
    .replace(first, first.toUpperCase())
}

export function slash(path: string): string {
  if (path.slice(0, 4) === '\\\\?\\') {
    return path
  }
  return path.split('\\').join('/')
}
