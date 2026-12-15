export function resolveMobileRouterPath(rawPath: unknown, baseUrl = '/'): string | null {
  if (typeof rawPath !== 'string' || !rawPath.startsWith('/') || rawPath.startsWith('//')) {
    return null
  }

  const normalizedBase = baseUrl.startsWith('/') ? baseUrl.replace(/\/+$/, '') : ''
  let path = rawPath

  if (normalizedBase && path.startsWith(normalizedBase)) {
    const nextChar = path[normalizedBase.length]
    if (nextChar === undefined || nextChar === '/' || nextChar === '?' || nextChar === '#') {
      const stripped = path.slice(normalizedBase.length)
      path = stripped.startsWith('/') ? stripped : `/${stripped}`
    }
  }

  if (!path.startsWith('/') || path.startsWith('//')) {
    return null
  }

  return path
}
