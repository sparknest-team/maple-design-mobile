import type { StyleVars } from '../theme-provider/props'

export function convert(theme: StyleVars, converter: (value: string) => string): StyleVars {
  return Object.entries(theme).reduce<Record<string, string>>((target, [key, value]) => {
    target[key] = value.includes('px')
      ? value.replace(/([+-]?(?:\d*\.\d+|\d+)(?:[eE][+-]?\d+)?)px\b/g, (_, number: string) => converter(number))
      : value

    return target
  }, {}) as StyleVars
}
