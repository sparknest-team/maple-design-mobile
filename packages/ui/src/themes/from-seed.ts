import type { StyleVars } from '../theme-provider'

export type ThemeRadiusPreset = 'none' | 'sharp' | 'sm' | 'md' | 'lg' | 'xl' | 'pill'
export type ThemeShadowPreset = 'none' | 'flat' | 'crisp' | 'soft' | 'brutal'
export type ThemeDensityPreset = 'compact' | 'default' | 'comfortable'
export type ThemeBlurPreset = 'none' | 'sm' | 'md' | 'lg'

export interface ThemeSeedRecipe {
  tonalMix?: string
  standardBgMix?: string
  standardBorderMix?: string
  hoverOpacity?: number | string
  activeOpacity?: number | string
  plainHoverOpacity?: number | string
  plainActiveOpacity?: number | string
}

export interface ThemeSeed {
  primary?: string
  accent?: string
  surface?: string
  content?: string
  info?: string
  success?: string
  warning?: string
  danger?: string
  mode?: 'light' | 'dark'
  radius?: ThemeRadiusPreset | { sm?: string; md?: string; lg?: string; pill?: string }
  borderWidth?: string
  shadow?: ThemeShadowPreset | { sm?: string; md?: string; lg?: string }
  backdropBlur?: ThemeBlurPreset | string
  density?: ThemeDensityPreset | Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', string>>
  fontFamily?: string
  recipe?: ThemeSeedRecipe
}

export interface FromSeedOptions {
  prefix?: 'c' | 'mp' | string
}

interface Rgba {
  r: number
  g: number
  b: number
  a: number
}

interface Oklch {
  l: number
  c: number
  h: number
}

const clamp = (v: number, min: number, max: number): number => (v < min ? min : v > max ? max : v)
const srgbToLinear = (c: number): number => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const linearToSrgb = (c: number): number => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

function parseHueAngle(raw: string, unit = 'deg'): number {
  const value = Number.parseFloat(raw)
  let deg = value
  const u = unit.toLowerCase()
  if (u === 'turn') {
    deg = value * 360
  } else if (u === 'rad') {
    deg = (value * 180) / Math.PI
  } else if (u === 'grad') {
    deg = value * 0.9
  }
  return ((deg % 360) + 360) % 360
}

function hslToSrgb(hDeg: number, s: number, l: number): { r: number; g: number; b: number } {
  const h = ((hDeg % 360) + 360) % 360
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let r1 = 0
  let g1 = 0
  let b1 = 0
  if (h < 60) {
    r1 = c
    g1 = x
  } else if (h < 120) {
    r1 = x
    g1 = c
  } else if (h < 180) {
    g1 = c
    b1 = x
  } else if (h < 240) {
    g1 = x
    b1 = c
  } else if (h < 300) {
    r1 = x
    b1 = c
  } else {
    r1 = c
    b1 = x
  }
  return {
    r: clamp(r1 + m, 0, 1),
    g: clamp(g1 + m, 0, 1),
    b: clamp(b1 + m, 0, 1),
  }
}

function rawOklchToLinearSrgb({ l, c, h }: Oklch) {
  const rad = (h * Math.PI) / 180
  const a = c * Math.cos(rad)
  const b = c * Math.sin(rad)

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b
  const s_ = l - 0.0894841775 * a - 1.291485548 * b

  const l3 = l_ * l_ * l_
  const m3 = m_ * m_ * m_
  const s3 = s_ * s_ * s_

  return {
    lr: 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3,
    lg: -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3,
    lb: -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3,
  }
}

const inGamut = ({ lr, lg, lb }: { lr: number; lg: number; lb: number }) =>
  lr >= -0.0001 && lr <= 1.0001 && lg >= -0.0001 && lg <= 1.0001 && lb >= -0.0001 && lb <= 1.0001

export function oklchToSrgb({ l, c, h }: Oklch): { r: number; g: number; b: number } {
  const L = clamp(l, 0, 1)
  if (L <= 0.0001) {
    return { r: 0, g: 0, b: 0 }
  }
  if (L >= 0.9999) {
    return { r: 1, g: 1, b: 1 }
  }

  let lin = rawOklchToLinearSrgb({ l: L, c, h })
  if (!inGamut(lin)) {
    let low = 0
    let high = c
    for (let i = 0; i < 18; i++) {
      const mid = (low + high) * 0.5
      const probe = rawOklchToLinearSrgb({ l: L, c: mid, h })
      if (inGamut(probe)) {
        low = mid
        lin = probe
      } else {
        high = mid
      }
    }
  }
  return {
    r: clamp(linearToSrgb(clamp(lin.lr, 0, 1)), 0, 1),
    g: clamp(linearToSrgb(clamp(lin.lg, 0, 1)), 0, 1),
    b: clamp(linearToSrgb(clamp(lin.lb, 0, 1)), 0, 1),
  }
}

export function parseCssColor(input: string): Rgba {
  const str = input.trim()
  const parseAlpha = (raw?: string) =>
    raw === undefined
      ? 1
      : raw.endsWith('%')
        ? clamp(Number.parseFloat(raw) / 100, 0, 1)
        : clamp(Number.parseFloat(raw), 0, 1)

  const hexMatch = /^#([0-9a-f]{3,8})$/i.exec(str)
  if (hexMatch) {
    const h = hexMatch[1]
    if (h.length === 3 || h.length === 4) {
      return {
        r: Number.parseInt(h[0] + h[0], 16) / 255,
        g: Number.parseInt(h[1] + h[1], 16) / 255,
        b: Number.parseInt(h[2] + h[2], 16) / 255,
        a: h.length === 4 ? Number.parseInt(h[3] + h[3], 16) / 255 : 1,
      }
    }
    if (h.length === 6 || h.length === 8) {
      return {
        r: Number.parseInt(h.slice(0, 2), 16) / 255,
        g: Number.parseInt(h.slice(2, 4), 16) / 255,
        b: Number.parseInt(h.slice(4, 6), 16) / 255,
        a: h.length === 8 ? Number.parseInt(h.slice(6, 8), 16) / 255 : 1,
      }
    }
  }

  const rgbMatch =
    /^rgba?\(\s*([0-9.]+%?)\s*[\s,]\s*([0-9.]+%?)\s*[\s,]\s*([0-9.]+%?)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i.exec(str)
  if (rgbMatch) {
    const parseChannel = (raw: string) =>
      raw.endsWith('%') ? clamp(Number.parseFloat(raw) / 100, 0, 1) : clamp(Number.parseFloat(raw) / 255, 0, 1)
    return {
      r: parseChannel(rgbMatch[1]),
      g: parseChannel(rgbMatch[2]),
      b: parseChannel(rgbMatch[3]),
      a: parseAlpha(rgbMatch[4]),
    }
  }

  const hslMatch =
    /^hsla?\(\s*([+-]?[0-9.]+)(deg|rad|grad|turn)?\s*[\s,]\s*([0-9.]+)%\s*[\s,]\s*([0-9.]+)%(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i.exec(
      str,
    )
  if (hslMatch) {
    const h = parseHueAngle(hslMatch[1], hslMatch[2])
    const s = clamp(Number.parseFloat(hslMatch[3]) / 100, 0, 1)
    const l = clamp(Number.parseFloat(hslMatch[4]) / 100, 0, 1)
    return { ...hslToSrgb(h, s, l), a: parseAlpha(hslMatch[5]) }
  }

  const oklchMatch =
    /^oklch\(\s*([0-9.]+%?)\s+([0-9.]+)\s+([+-]?[0-9.]+)(deg|rad|grad|turn)?(?:\s*\/\s*([0-9.]+%?))?\s*\)$/i.exec(str)
  if (oklchMatch) {
    const lRaw = oklchMatch[1]
    const l = lRaw.endsWith('%') ? Number.parseFloat(lRaw) / 100 : Number.parseFloat(lRaw)
    const c = Number.parseFloat(oklchMatch[2])
    const h = parseHueAngle(oklchMatch[3], oklchMatch[4])
    return { ...oklchToSrgb({ l, c, h }), a: parseAlpha(oklchMatch[5]) }
  }

  throw new Error(
    `Unsupported CSS color format: "${input}". Bare RGB channel tuples are forbidden; pass #hex, rgb(), hsl(), or oklch().`,
  )
}

export function formatHex({ r, g, b, a = 1 }: { r: number; g: number; b: number; a?: number }): string {
  const toByte = (v: number) =>
    Math.round(clamp(v, 0, 1) * 255)
      .toString(16)
      .padStart(2, '0')
  const base = `#${toByte(r)}${toByte(g)}${toByte(b)}`
  return a < 0.999 ? `${base}${toByte(a)}` : base
}

function formatOpaqueHex({ r, g, b }: { r: number; g: number; b: number }): string {
  return formatHex({ r, g, b, a: 1 })
}

export function formatRgba({ r, g, b }: { r: number; g: number; b: number }, alpha: number): string {
  const R = Math.round(clamp(r, 0, 1) * 255)
  const G = Math.round(clamp(g, 0, 1) * 255)
  const B = Math.round(clamp(b, 0, 1) * 255)
  const A = Number(clamp(alpha, 0, 1).toFixed(3))
  return `rgba(${R}, ${G}, ${B}, ${A})`
}

export function srgbToOklch({ r, g, b }: { r: number; g: number; b: number }): Oklch {
  const lr = srgbToLinear(r)
  const lg = srgbToLinear(g)
  const lb = srgbToLinear(b)

  const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_
  const bVal = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_

  const C = Math.hypot(a, bVal)
  let H = (Math.atan2(bVal, a) * 180) / Math.PI
  if (H < 0) {
    H += 360
  }
  return { l: clamp(L, 0, 1), c: C < 1e-5 ? 0 : C, h: C < 1e-5 ? 0 : H }
}

function oklchToHex(lch: Oklch): string {
  return formatOpaqueHex(oklchToSrgb(lch))
}

function relativeLuminance(color: string | { r: number; g: number; b: number }): number {
  const rgb = typeof color === 'string' ? parseCssColor(color) : color
  return 0.2126 * srgbToLinear(rgb.r) + 0.7152 * srgbToLinear(rgb.g) + 0.0722 * srgbToLinear(rgb.b)
}

export function pickReadableOnSolid(
  solidColor: string,
  { lightInk = '#ffffff', darkInk = '#17224b' }: { lightInk?: string; darkInk?: string } = {},
): string {
  const rgb = parseCssColor(solidColor)
  const { l, c } = srgbToOklch(rgb)
  const effectiveL = l - c * 0.22
  if (l >= 0.82 || effectiveL >= 0.75) {
    return darkInk
  }
  return lightInk
}

export function generateOklchScale(
  seedColor: string,
  { mode = 'light', surfaceColor }: { mode?: 'light' | 'dark'; surfaceColor?: string } = {},
): string[] {
  const seedRgb = parseCssColor(seedColor)
  const seedHex = formatOpaqueHex(seedRgb)
  const seedLch = srgbToOklch(seedRgb)

  if (mode === 'light') {
    const hiL = clamp(Math.max(0.972, seedLch.l + (0.994 - seedLch.l) * 0.88), seedLch.l, 1)
    const lightTargets: Array<{ l: number; cScale: number } | null> = [
      { l: seedLch.l + (hiL - seedLch.l) * 0.94, cScale: 0.16 },
      { l: seedLch.l + (hiL - seedLch.l) * 0.8, cScale: 0.32 },
      { l: seedLch.l + (hiL - seedLch.l) * 0.63, cScale: 0.52 },
      { l: seedLch.l + (hiL - seedLch.l) * 0.43, cScale: 0.72 },
      { l: seedLch.l + (hiL - seedLch.l) * 0.22, cScale: 0.88 },
      null,
      { l: clamp(seedLch.l * 0.88, 0, seedLch.l), cScale: 0.96 },
      { l: clamp(seedLch.l * 0.75, 0, seedLch.l), cScale: 0.9 },
      { l: clamp(seedLch.l * 0.61, 0, seedLch.l), cScale: 0.8 },
      { l: clamp(seedLch.l * 0.47, 0, seedLch.l), cScale: 0.68 },
    ]
    return lightTargets.map((step) =>
      step === null ? seedHex : oklchToHex({ l: step.l, c: seedLch.c * step.cScale, h: seedLch.h }),
    )
  }

  const baseL = clamp(surfaceColor ? srgbToOklch(parseCssColor(surfaceColor)).l : 0.19, 0.08, 0.45)
  const anchorL = clamp(Math.max(seedLch.l, 0.64), 0.64, 1)
  const preserveDarkSeed = seedLch.l >= 0.64
  const darkTargets: Array<{ l: number; cScale: number } | null> = [
    { l: clamp(baseL + (anchorL - baseL) * 0.14, baseL, anchorL), cScale: 0.34 },
    { l: clamp(baseL + (anchorL - baseL) * 0.26, baseL, anchorL), cScale: 0.48 },
    { l: clamp(baseL + (anchorL - baseL) * 0.4, baseL, anchorL), cScale: 0.64 },
    { l: clamp(baseL + (anchorL - baseL) * 0.56, baseL, anchorL), cScale: 0.8 },
    { l: clamp(baseL + (anchorL - baseL) * 0.76, baseL, anchorL), cScale: 0.92 },
    preserveDarkSeed ? null : { l: anchorL, cScale: 1 },
    { l: clamp(anchorL + (Math.max(anchorL, 0.97) - anchorL) * 0.24, anchorL, 1), cScale: 0.84 },
    { l: clamp(anchorL + (Math.max(anchorL, 0.975) - anchorL) * 0.48, anchorL, 1), cScale: 0.64 },
    { l: clamp(anchorL + (Math.max(anchorL, 0.985) - anchorL) * 0.72, anchorL, 1), cScale: 0.4 },
    { l: clamp(anchorL + (Math.max(anchorL, 0.992) - anchorL) * 0.9, anchorL, 1), cScale: 0.2 },
  ]
  return darkTargets.map((step) =>
    step === null ? seedHex : oklchToHex({ l: step.l, c: seedLch.c * step.cScale, h: seedLch.h }),
  )
}

function generateNeutralScale({
  surfaceColor = '#ffffff',
  contentColor = '#1d2129',
  mode = 'light',
}: {
  surfaceColor?: string
  contentColor?: string
  mode?: 'light' | 'dark'
} = {}): string[] {
  const surfLch = srgbToOklch(parseCssColor(surfaceColor))
  const inkLch = srgbToOklch(parseCssColor(contentColor))
  const tintHue = surfLch.c > 0.004 ? surfLch.h : inkLch.h
  const tintChroma = Math.min(Math.max(surfLch.c, inkLch.c * 0.25), 0.025)

  const lightnessSteps =
    mode === 'light'
      ? [0.978, 0.961, 0.929, 0.858, 0.765, 0.635, 0.485, 0.375, 0.285, clamp(inkLch.l, 0.14, 0.3)]
      : [0.205, 0.255, 0.32, 0.395, 0.485, 0.595, 0.715, 0.825, 0.905, 0.965]

  return lightnessSteps.map((l, idx) =>
    oklchToHex({
      l,
      c: tintChroma * (idx === 0 || idx === 9 ? 0.5 : 1),
      h: tintHue,
    }),
  )
}

const RADIUS_PRESETS: Record<ThemeRadiusPreset, { sm: string; md: string; lg: string; pill: string }> = {
  none: { sm: '0px', md: '0px', lg: '0px', pill: '0px' },
  sharp: { sm: '0px', md: '2px', lg: '4px', pill: '999px' },
  sm: { sm: '2px', md: '4px', lg: '6px', pill: '999px' },
  md: { sm: '4px', md: '8px', lg: '12px', pill: '999px' },
  lg: { sm: '8px', md: '14px', lg: '20px', pill: '999px' },
  xl: { sm: '12px', md: '20px', lg: '28px', pill: '999px' },
  pill: { sm: '12px', md: '24px', lg: '32px', pill: '999px' },
}

const BLUR_PRESETS: Record<ThemeBlurPreset, string> = {
  none: 'none',
  sm: 'blur(8px)',
  md: 'blur(14px)',
  lg: 'blur(24px)',
}

const DESKTOP_DENSITY: Record<ThemeDensityPreset, Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', string>> = {
  compact: { xs: '24px', sm: '28px', md: '32px', lg: '36px', xl: '40px' },
  default: { xs: '28px', sm: '32px', md: '36px', lg: '40px', xl: '44px' },
  comfortable: { xs: '32px', sm: '36px', md: '40px', lg: '44px', xl: '50px' },
}

const MOBILE_DENSITY: Record<ThemeDensityPreset, Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', string>> = {
  compact: { xs: '38px', sm: '42px', md: '46px', lg: '50px', xl: '54px' },
  default: { xs: '44px', sm: '48px', md: '52px', lg: '56px', xl: '60px' },
  comfortable: { xs: '48px', sm: '52px', md: '56px', lg: '60px', xl: '66px' },
}

function buildShadows(
  shadowPreset: ThemeSeed['shadow'],
  mode: 'light' | 'dark',
  inkHex: string,
): { sm?: string; md?: string; lg?: string } | null {
  if (!shadowPreset) {
    return null
  }
  if (typeof shadowPreset === 'object') {
    return shadowPreset
  }
  if (shadowPreset === 'none' || shadowPreset === 'flat') {
    return { sm: 'none', md: 'none', lg: 'none' }
  }
  if (shadowPreset === 'brutal') {
    const stroke = mode === 'dark' ? 'rgba(0, 0, 0, 0.85)' : inkHex
    return {
      sm: `2px 2px 0px ${stroke}`,
      md: `4px 4px 0px ${stroke}`,
      lg: `6px 6px 0px ${stroke}`,
    }
  }
  if (shadowPreset === 'crisp') {
    const alpha = mode === 'dark' ? 0.36 : 0.1
    return {
      sm: `0 1px 2px 0 rgba(0, 0, 0, ${alpha})`,
      md: `0 4px 10px -2px rgba(0, 0, 0, ${(alpha * 1.3).toFixed(2)}), 0 1px 3px 0 rgba(0, 0, 0, ${alpha})`,
      lg: `0 12px 24px -4px rgba(0, 0, 0, ${(alpha * 1.6).toFixed(2)}), 0 4px 8px -2px rgba(0, 0, 0, ${alpha})`,
    }
  }
  const a1 = mode === 'dark' ? 0.42 : 0.08
  const a2 = mode === 'dark' ? 0.32 : 0.05
  return {
    sm: `0 2px 8px -2px rgba(0, 0, 0, ${a1}), 0 1px 3px 0 rgba(0, 0, 0, ${a2})`,
    md: `0 8px 24px -4px rgba(0, 0, 0, ${(a1 * 1.35).toFixed(2)}), 0 3px 8px -2px rgba(0, 0, 0, ${a2})`,
    lg: `0 20px 44px -8px rgba(0, 0, 0, ${(a1 * 1.75).toFixed(2)}), 0 8px 16px -4px rgba(0, 0, 0, ${a2})`,
  }
}

function ensureReadableForeground(colorHex: string, surfaceHex: string, mode: 'light' | 'dark'): string {
  const lch = srgbToOklch(parseCssColor(colorHex))
  const surfL = srgbToOklch(parseCssColor(surfaceHex)).l
  if (mode === 'light' && surfL > 0.75 && lch.l > 0.68) {
    return oklchToHex({ l: 0.48, c: Math.min(lch.c * 1.05, 0.22), h: lch.h })
  }
  if (mode === 'dark' && surfL < 0.35 && lch.l < 0.56) {
    return oklchToHex({ l: 0.74, c: Math.min(lch.c, 0.2), h: lch.h })
  }
  return formatOpaqueHex(parseCssColor(colorHex))
}

export function fromSeed(seed: ThemeSeed = {}, options: FromSeedOptions = {}): StyleVars {
  const prefix = options.prefix ?? 'mp'
  const isMobile = prefix === 'mp'

  const inferredMode: 'light' | 'dark' =
    seed.mode ?? (seed.surface && relativeLuminance(seed.surface) < 0.22 ? 'dark' : 'light')
  const isDark = inferredMode === 'dark'

  const pageSurface = formatOpaqueHex(parseCssColor(seed.surface ?? (isDark ? '#17171a' : '#ffffff')))
  const surfLch = srgbToOklch(parseCssColor(pageSurface))

  let primaryInk: string
  let rawDarkSeedInk: string | undefined
  if (seed.content) {
    const rawInkRgb = parseCssColor(seed.content)
    const rawInkHex = formatOpaqueHex(rawInkRgb)
    const rawInkLch = srgbToOklch(rawInkRgb)
    if (rawInkLch.l < 0.5) {
      rawDarkSeedInk = rawInkHex
    }
    if (isDark && surfLch.l < 0.45 && rawInkLch.l < 0.55) {
      primaryInk = oklchToHex({ l: 0.94, c: Math.min(rawInkLch.c * 0.35, 0.035), h: rawInkLch.h })
    } else if (!isDark && surfLch.l > 0.55 && rawInkLch.l > 0.6) {
      primaryInk = oklchToHex({ l: 0.22, c: Math.min(rawInkLch.c * 0.5, 0.04), h: rawInkLch.h })
    } else {
      primaryInk = rawInkHex
    }
  } else {
    primaryInk = isDark ? '#f2f3f5' : '#1d2129'
  }
  const inkRgb = parseCssColor(primaryInk)

  const defaultSurface = isDark
    ? oklchToHex({ l: Math.min(surfLch.l + 0.045, 0.32), c: surfLch.c, h: surfLch.h })
    : pageSurface
  const raisedSurface = isDark
    ? oklchToHex({ l: Math.min(surfLch.l + 0.075, 0.36), c: surfLch.c, h: surfLch.h })
    : pageSurface
  const elevatedSurface = isDark
    ? oklchToHex({ l: Math.min(surfLch.l + 0.095, 0.39), c: surfLch.c, h: surfLch.h })
    : pageSurface
  const overlaySurface = isDark
    ? oklchToHex({ l: Math.min(surfLch.l + 0.115, 0.42), c: surfLch.c, h: surfLch.h })
    : pageSurface

  const darkContrastInk = isDark ? (rawDarkSeedInk ?? pageSurface) : primaryInk
  const lightContrastInk = '#ffffff'

  const primaryHex = formatOpaqueHex(parseCssColor(seed.primary ?? '#00bebe'))
  const accentHex = formatOpaqueHex(parseCssColor(seed.accent ?? primaryHex))
  const infoHex = formatOpaqueHex(parseCssColor(seed.info ?? '#3491fa'))
  const successHex = formatOpaqueHex(parseCssColor(seed.success ?? '#00b42a'))
  const warningHex = formatOpaqueHex(parseCssColor(seed.warning ?? '#ff7d00'))
  const dangerHex = formatOpaqueHex(parseCssColor(seed.danger ?? '#f53f3f'))

  const vars: Record<string, string> = {}
  const set = (name: string, value: string) => {
    vars[`--${prefix}-${name}`] = value
  }

  set('color-scheme', inferredMode)

  const palettes: Record<string, string> = {
    brand: primaryHex,
    primary: primaryHex,
    blue: infoHex,
    info: infoHex,
    success: successHex,
    warning: warningHex,
    danger: dangerHex,
  }
  for (const [paletteName, hex] of Object.entries(palettes)) {
    const scale = generateOklchScale(hex, { mode: inferredMode, surfaceColor: pageSurface })
    scale.forEach((stepHex, idx) => {
      set(`${paletteName}-${idx + 1}`, stepHex)
    })
  }

  const grayScale = generateNeutralScale({
    surfaceColor: pageSurface,
    contentColor: primaryInk,
    mode: inferredMode,
  })
  grayScale.forEach((stepHex, idx) => {
    set(`gray-${idx + 1}`, stepHex)
  })

  set('sys-color-surface-page', pageSurface)
  set('sys-color-surface-default', defaultSurface)
  set('sys-color-surface-raised', raisedSurface)
  set('sys-color-surface-elevated', elevatedSurface)
  set('sys-color-surface-overlay', overlaySurface)

  const fillAlphas = isDark ? [0.05, 0.09, 0.13, 0.18] : [0.04, 0.08, 0.12, 0.16]
  set('sys-color-surface-muted', formatRgba(inkRgb, fillAlphas[0]))
  set('sys-color-surface-disabled', isDark ? formatRgba(inkRgb, fillAlphas[1]) : grayScale[2])
  set('sys-color-fill-subtle', formatRgba(inkRgb, fillAlphas[1]))
  set('sys-color-fill-default', formatRgba(inkRgb, fillAlphas[2]))
  set('sys-color-fill-strong', formatRgba(inkRgb, fillAlphas[3]))

  const textAlphas = isDark ? [0.92, 0.72, 0.52, 0.32] : [1, 0.7, 0.46, 0.28]
  set(
    'sys-color-content-primary',
    isDark && !seed.content ? formatRgba({ r: 1, g: 1, b: 1 }, textAlphas[0]) : primaryInk,
  )
  set('sys-color-content-secondary', formatRgba(inkRgb, textAlphas[1]))
  set('sys-color-content-tertiary', formatRgba(inkRgb, textAlphas[2]))
  set('sys-color-content-decorative', formatRgba(inkRgb, textAlphas[3]))
  set('sys-color-content-disabled', formatRgba(inkRgb, isDark ? 0.3 : 0.28))
  set('sys-color-content-on-dark', lightContrastInk)
  set('sys-color-content-on-bright', darkContrastInk)

  const borderAlphas = isDark ? [0.09, 0.14, 0.22, 0.34] : [0.08, 0.15, 0.24, 0.42]
  set('sys-color-border-subtle', formatRgba(inkRgb, borderAlphas[0]))
  set('sys-color-border-default', formatRgba(inkRgb, borderAlphas[1]))
  set('sys-color-border-emphasis', formatRgba(inkRgb, borderAlphas[2]))
  set('sys-color-border-strong', formatRgba(inkRgb, borderAlphas[3]))

  const activePrimary = vars[`--${prefix}-primary-6`]
  const activeAccent =
    accentHex === primaryHex
      ? activePrimary
      : generateOklchScale(accentHex, { mode: inferredMode, surfaceColor: pageSurface })[5]
  const activeInfo = vars[`--${prefix}-info-6`]
  const activeSuccess = vars[`--${prefix}-success-6`]
  const activeWarning = vars[`--${prefix}-warning-6`]
  const activeDanger = vars[`--${prefix}-danger-6`]

  set('sys-color-action-primary', activePrimary)
  set('sys-color-accent', activeAccent)
  set('sys-color-status-default', isDark ? grayScale[8] : '#000000')
  set('sys-color-status-secondary', isDark ? grayScale[3] : grayScale[6])
  set('sys-color-status-tertiary', isDark ? grayScale[1] : grayScale[5])
  set('sys-color-status-info', activeInfo)
  set('sys-color-status-success', activeSuccess)
  set('sys-color-status-warning', activeWarning)
  set('sys-color-status-danger', activeDanger)

  set('sys-color-content-brand', ensureReadableForeground(activePrimary, defaultSurface, inferredMode))
  set('sys-color-content-accent', ensureReadableForeground(activeAccent, defaultSurface, inferredMode))
  set('sys-color-content-info', ensureReadableForeground(activeInfo, defaultSurface, inferredMode))
  set('sys-color-content-success', ensureReadableForeground(activeSuccess, defaultSurface, inferredMode))
  set('sys-color-content-warning', ensureReadableForeground(activeWarning, defaultSurface, inferredMode))
  set('sys-color-content-danger', ensureReadableForeground(activeDanger, defaultSurface, inferredMode))

  set('sys-color-content-on-default', isDark ? darkContrastInk : lightContrastInk)
  set('sys-color-content-on-secondary', lightContrastInk)
  set('sys-color-content-on-tertiary', isDark ? `var(--${prefix}-sys-color-content-primary)` : lightContrastInk)
  set(
    'sys-color-content-on-action',
    pickReadableOnSolid(activePrimary, { lightInk: lightContrastInk, darkInk: darkContrastInk }),
  )
  set(
    'sys-color-content-on-accent',
    pickReadableOnSolid(activeAccent, { lightInk: lightContrastInk, darkInk: darkContrastInk }),
  )
  set(
    'sys-color-content-on-info',
    pickReadableOnSolid(activeInfo, { lightInk: lightContrastInk, darkInk: darkContrastInk }),
  )
  set(
    'sys-color-content-on-success',
    pickReadableOnSolid(activeSuccess, { lightInk: lightContrastInk, darkInk: darkContrastInk }),
  )
  set(
    'sys-color-content-on-warning',
    pickReadableOnSolid(activeWarning, { lightInk: lightContrastInk, darkInk: darkContrastInk }),
  )
  set(
    'sys-color-content-on-danger',
    pickReadableOnSolid(activeDanger, { lightInk: lightContrastInk, darkInk: darkContrastInk }),
  )

  const accentRgb = parseCssColor(activeAccent)
  set(
    'sys-color-state-hover',
    accentHex !== primaryHex ? formatRgba(accentRgb, isDark ? 0.14 : 0.12) : `var(--${prefix}-sys-color-fill-subtle)`,
  )
  set('sys-color-state-selected', formatRgba(accentRgb, isDark ? 0.22 : 0.14))

  const recipe = seed.recipe ?? {}
  set('sys-recipe-tonal-mix', recipe.tonalMix ?? (isDark ? '18%' : '12%'))
  set('sys-recipe-standard-background-mix', recipe.standardBgMix ?? (isDark ? '14%' : '8%'))
  set('sys-recipe-standard-border-mix', recipe.standardBorderMix ?? (isDark ? '38%' : '30%'))
  if (recipe.hoverOpacity !== undefined) {
    set('sys-state-opacity-hover', String(recipe.hoverOpacity))
  }
  if (recipe.activeOpacity !== undefined) {
    set('sys-state-opacity-active', String(recipe.activeOpacity))
  }
  if (recipe.plainHoverOpacity !== undefined) {
    set('sys-state-plain-opacity-hover', String(recipe.plainHoverOpacity))
  }
  if (recipe.plainActiveOpacity !== undefined) {
    set('sys-state-plain-opacity-active', String(recipe.plainActiveOpacity))
  }

  if (seed.radius) {
    const rad = typeof seed.radius === 'string' ? (RADIUS_PRESETS[seed.radius] ?? RADIUS_PRESETS.md) : seed.radius
    if (rad.sm) {
      set('sys-radius-sm', rad.sm)
    }
    if (rad.md) {
      set('sys-radius-md', rad.md)
    }
    if (rad.lg) {
      set('sys-radius-lg', rad.lg)
    }
    if (rad.pill) {
      set('sys-radius-pill', rad.pill)
    }
    if (seed.radius === 'pill') {
      set('sys-control-border-radius', `var(--${prefix}-sys-radius-pill)`)
    }
  }

  if (seed.borderWidth) {
    set('sys-border-width', seed.borderWidth)
  }

  const shadows = buildShadows(seed.shadow, inferredMode, primaryInk)
  if (shadows) {
    if (shadows.sm) {
      set('sys-shadow-sm', shadows.sm)
    }
    if (shadows.md) {
      set('sys-shadow-md', shadows.md)
    }
    if (shadows.lg) {
      set('sys-shadow-lg', shadows.lg)
    }
  }

  if (seed.backdropBlur) {
    const rawBlur = seed.backdropBlur.trim()
    const blurVal =
      (BLUR_PRESETS as Record<string, string | undefined>)[rawBlur] ??
      (rawBlur.includes('(') ? rawBlur : `blur(${rawBlur})`)
    const hasBlur = !/^(?:none|0(?:px)?|blur\(\s*0(?:px)?\s*\))$/i.test(blurVal.trim())
    set('sys-backdrop-filter-popup', hasBlur ? blurVal : 'none')
    if (hasBlur) {
      set('sys-color-surface-overlay', formatRgba(parseCssColor(overlaySurface), isDark ? 0.76 : 0.82))
      set('sys-color-surface-raised', formatRgba(parseCssColor(raisedSurface), isDark ? 0.8 : 0.86))
    }
  }

  if (seed.density) {
    const map = isMobile ? MOBILE_DENSITY : DESKTOP_DENSITY
    const heights = typeof seed.density === 'string' ? map[seed.density] : seed.density
    if (heights) {
      for (const sz of ['xs', 'sm', 'md', 'lg', 'xl'] as const) {
        if (heights[sz]) {
          set(`sys-control-height-${sz}`, heights[sz]!)
        }
      }
    }
  }

  if (seed.fontFamily) {
    set('sys-font-family', seed.fontFamily)
  }

  set('sys-focus-ring-color', `color-mix(in srgb, var(--${prefix}-sys-color-accent) 45%, transparent)`)

  return vars as StyleVars
}
