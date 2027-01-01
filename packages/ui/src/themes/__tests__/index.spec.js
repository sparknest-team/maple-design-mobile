import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { expect, test } from 'vitest'
import Themes from '..'
import { generateOklchScale, parseCssColor, srgbToOklch } from '../from-seed'

function collectDeclaredCssTokens(dir, map = new Map()) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, ent.name)
    if (ent.isDirectory()) {
      collectDeclaredCssTokens(full, map)
    } else if (ent.name.endsWith('.less') || ent.name.endsWith('.css')) {
      const content = readFileSync(full, 'utf8')
      for (const match of content.matchAll(/(--mp-[a-z0-9-]+)\s*:\s*([^;{}]+);/gi)) {
        if (!map.has(match[1])) {
          map.set(match[1], match[2].trim())
        }
      }
    }
  }
  return map
}

function assertLiveCssTokenContract(label, declared, themeVars) {
  const merged = new Map(declared)
  for (const [k, v] of Object.entries(themeVars)) {
    merged.set(k, String(v))
  }

  for (const [key, val] of Object.entries(themeVars)) {
    expect(declared.has(key), `[${label}] emits undeclared CSS token "${key}"`).toBe(true)
    expect(key).not.toMatch(/^--mp-internal-/)
    for (const refMatch of String(val).matchAll(/var\(\s*(?:~['"])?(--mp-[a-z0-9-]+)(?:['"])?\s*(?:,[^)]+)?\)/gi)) {
      expect(merged.has(refMatch[1]), `[${label}] "${key}" references undefined token "${refMatch[1]}"`).toBe(true)
    }
  }

  for (const startKey of Object.keys(themeVars)) {
    const visited = new Set([startKey])
    const queue = [startKey]
    while (queue.length > 0) {
      const curr = queue.shift()
      const expr = merged.get(curr) ?? ''
      for (const refMatch of expr.matchAll(/var\(\s*(?:~['"])?(--mp-[a-z0-9-]+)(?:['"])?/gi)) {
        const next = refMatch[1]
        expect(
          next === startKey,
          `[${label}] CSS variable dependency cycle detected on "${startKey}" via "${curr}"`,
        ).toBe(false)
        if (!visited.has(next) && merged.has(next)) {
          visited.add(next)
          queue.push(next)
        }
      }
    }
  }
}

test('selection dark themes use current component tokens and semantic roles', () => {
  for (const theme of [Themes.default.dark]) {
    expect(theme['--mp-cascader-item-text-color']).toBe('var(--mp-sys-color-content-primary)')
    expect(theme).not.toHaveProperty('--mp-cascader-item-background-color-active')
    expect(theme['--mp-cascader-item-background-color-hover']).toBe('var(--mp-sys-color-state-selected)')
    expect(theme).not.toHaveProperty('--mp-cascader-option-text-color')
    // Select resolves these roles from token.less in every theme, like Cedar.
    expect(theme).not.toHaveProperty('--mp-select-popup-background-color')
    expect(theme).not.toHaveProperty('--mp-select-popup-option-background-color-selected')
    expect(theme).not.toHaveProperty('--mp-select-popup-option-text-color-selected')
    for (const suffix of ['', '-hover', '-focus']) {
      expect(theme).not.toHaveProperty(`--mp-field-variant-filled-background-color${suffix}`)
    }
    expect(theme).not.toHaveProperty('--mp-field-suffix-text-color')
    expect(theme['--mp-field-error-color']).toBe('var(--mp-sys-color-content-danger)')
  }
})

test('floating themes inherit semantic colors without per-brand text exceptions', () => {
  for (const theme of [Themes.default.dark]) {
    for (const key of [
      'tooltip-background',
      'tooltip-text-color',
      'tooltip-opacity',
      'popover-background',
      'overlay-background-color',
    ]) {
      expect(theme).not.toHaveProperty('--mp-' + key)
    }
    for (const status of ['primary', 'info', 'success', 'warning', 'danger']) {
      expect(theme).not.toHaveProperty('--mp-tooltip-status-' + status + '-background')
      expect(theme).not.toHaveProperty('--mp-tooltip-status-' + status + '-text-color')
    }
  }
})

test('default light theme', () => {
  expect(Themes.default.light).toMatchSnapshot()
})

test('dark themes inherit current surfaces and omit removed clock tokens', () => {
  for (const theme of [Themes.default.dark]) {
    for (const key of [
      'menu-background-color',
      'menu-option-text-color',
      'menu-option-selected-background',
      'menu-option-selected-text-color',
      'floating-panel-background',
    ]) {
      expect(theme).not.toHaveProperty('--mp-' + key)
    }
    expect(Object.keys(theme).some((key) => key.startsWith('--mp-time-picker-clock-'))).toBe(false)
  }
})

test('default dark theme', () => {
  expect(Themes.default.dark).toMatchSnapshot()
})

test('dark card keeps semantic contrast roles', () => {
  for (const theme of [Themes.default.dark]) {
    expect(theme['--mp-card-floating-buttons-color']).toBe('var(--mp-sys-color-content-primary)')
    expect(theme['--mp-card-close-button-background-color']).toBe('#212121')
    expect(theme['--mp-card-close-button-text-color']).toBe('var(--mp-sys-color-content-on-dark)')
    expect(theme).not.toHaveProperty('--mp-card-close-button-primary-color')
  }
})

test('dark divider keeps semantic line and label roles', () => {
  for (const theme of [Themes.default.dark]) {
    expect(theme['--mp-divider-color']).toBe('var(--mp-sys-color-border-default)')
    expect(theme['--mp-divider-text-color']).toBe('var(--mp-sys-color-content-secondary)')
  }
})

test('dark avatar keeps semantic content and surface roles', () => {
  for (const theme of [Themes.default.dark]) {
    expect(theme['--mp-avatar-background-color']).toBe('#303030')
    expect(theme['--mp-avatar-border-color']).toBe('var(--mp-sys-color-surface-default)')
    expect(theme['--mp-avatar-text-color']).toBe('var(--mp-sys-color-content-primary)')
  }
})

test('dark badge keeps governed status roles', () => {
  // Semantic defaults live in the component; dark themes only override real exceptions.
  const badgeTokens = readFileSync(resolve(__dirname, '../../badge/style/token.less'), 'utf8')
  const defaults = Object.fromEntries(
    [...badgeTokens.matchAll(/(--mp-badge-[\w-]+):\s*([^;]+);/g)].map((match) => [match[1], match[2]]),
  )
  for (const overrides of [Themes.default.dark]) {
    const theme = { ...defaults, ...overrides }
    expect(theme['--mp-badge-description-text-color']).toBe('var(--mp-sys-color-content-primary)')
    expect(theme['--mp-badge-status-default-background-color']).toBe('var(--mp-sys-color-status-default)')
    expect(theme['--mp-badge-status-default-text-color']).toBe('var(--mp-sys-color-content-on-default)')
    expect(theme['--mp-badge-text-color']).toBe('var(--mp-sys-color-content-on-action)')
    expect(theme['--mp-badge-status-tertiary-text-color']).toBe('var(--mp-sys-color-content-on-tertiary)')
    for (const status of ['info', 'success', 'warning', 'danger']) {
      expect(theme[`--mp-badge-status-${status}-background-color`]).toBe(`var(--mp-sys-color-status-${status})`)
      expect(theme[`--mp-badge-status-${status}-text-color`]).toBe(`var(--mp-sys-color-content-on-${status})`)
      expect(theme[`--mp-badge-variant-outline-status-${status}-text-color`]).toBe(
        `var(--mp-sys-color-content-${status})`,
      )
    }
    expect(theme['--mp-badge-status-primary-background-color']).toBe('var(--mp-sys-color-action-primary)')
    expect(theme['--mp-badge-status-primary-text-color']).toBe('var(--mp-sys-color-content-on-action)')
    expect(theme['--mp-badge-variant-outline-status-primary-text-color']).toBe('var(--mp-sys-color-content-brand)')
    expect(theme['--mp-badge-variant-outline-status-default-text-color']).toBe('var(--mp-sys-color-content-primary)')
  }
})

test('default theme exposes teal brand colors as standard hex colors without cyclic self-references', () => {
  expect(Themes.default.light['--mp-primary-6']).toBe('#00bebe')
  expect(Themes.default.dark['--mp-primary-6']).toBe('#29cbc5')
  expect(Themes.default.dark['--mp-sys-color-surface-page']).toBe('#17171a')
  expect(Themes.firefly.dark['--mp-slider-color-active']).toBe('#CFC7FF')
  expect(Themes.firefly.dark['--mp-button-primary-color-disabled']).toBe('#465674')
  for (const preset of [Themes.default.light, Themes.default.dark, Themes.firefly.light, Themes.firefly.dark]) {
    for (const [key, val] of Object.entries(preset)) {
      expect(val).not.toBe(`var(${key})`)
    }
  }
})

test('Themes.fromSeed generates contrast-safe mobile tokens and handles extreme seeds, hsl, radius presets, and opposite-polarity content', () => {
  const lime = Themes.fromSeed({ primary: '#eaff68', accent: '#816ce0', radius: 'pill' })
  expect(lime['--mp-sys-color-action-primary']).toBe('#eaff68')
  expect(lime['--mp-sys-color-content-on-action']).toBe('#1d2129')
  expect(lime['--mp-sys-color-accent']).toBe('#816ce0')
  expect(lime['--mp-sys-control-border-radius']).toBe('var(--mp-sys-radius-pill)')
  expect(lime['--mp-sys-color-content-primary']).toBe('#1d2129')

  const darkSeed = Themes.fromSeed({ primary: '#6366f1', mode: 'dark', radius: 'lg' })
  expect(darkSeed['--mp-color-scheme']).toBe('dark')
  expect(darkSeed['--mp-sys-radius-sm']).toBe('8px')
  expect(darkSeed['--mp-sys-radius-md']).toBe('14px')
  expect(darkSeed['--mp-sys-radius-lg']).toBe('20px')
  expect(darkSeed['--mp-sys-radius-pill']).toBe('999px')
  expect(darkSeed['--mp-sys-color-content-primary']).not.toContain('--mp-color-text-')
  expect(darkSeed['--mp-sys-color-surface-muted']).not.toContain('--mp-color-fill-')
  expect(darkSeed['--mp-sys-color-border-default']).not.toContain('--mp-color-border-')

  for (const seed of ['#000000', '#0f172a', '#6366f1', '#eaff68', '#ffffff']) {
    const lightL = generateOklchScale(seed, { mode: 'light' }).map((hex) => srgbToOklch(parseCssColor(hex)).l)
    for (let i = 1; i < lightL.length; i++) {
      expect(lightL[i]).toBeLessThanOrEqual(lightL[i - 1] + 0.005)
    }
    const darkL = generateOklchScale(seed, { mode: 'dark' }).map((hex) => srgbToOklch(parseCssColor(hex)).l)
    for (let i = 1; i < darkL.length; i++) {
      expect(darkL[i]).toBeGreaterThanOrEqual(darkL[i - 1] - 0.005)
    }
  }

  const whiteDark = Themes.fromSeed({ primary: '#ffffff', mode: 'dark' })
  expect(whiteDark['--mp-primary-6']).toBe('#ffffff')
  expect(whiteDark['--mp-sys-color-content-on-action']).toBe('#17171a')

  const hslTheme = Themes.fromSeed({ primary: 'hsl(239 84% 67% / 50%)', backdropBlur: '0px' })
  expect(hslTheme['--mp-primary-6']).toMatch(/^#[0-9a-f]{6}$/)
  expect(hslTheme['--mp-sys-backdrop-filter-popup']).toBe('none')
  expect(hslTheme['--mp-sys-color-surface-overlay']).toBe('#ffffff')

  const sharedBrandDark = Themes.fromSeed({ primary: '#eaff68', content: '#17224b', mode: 'dark' })
  expect(srgbToOklch(parseCssColor(sharedBrandDark['--mp-sys-color-content-primary'])).l).toBeGreaterThan(0.85)
  expect(sharedBrandDark['--mp-sys-color-content-on-action']).toBe('#17224b')

  const declared = collectDeclaredCssTokens(resolve(__dirname, '../..'))
  assertLiveCssTokenContract('default.light', declared, Themes.default.light)
  assertLiveCssTokenContract('default.dark', declared, Themes.default.dark)
  assertLiveCssTokenContract('firefly.light', declared, Themes.firefly.light)
  assertLiveCssTokenContract('firefly.dark', declared, Themes.firefly.dark)
  assertLiveCssTokenContract(
    'fromSeed(full-light)',
    declared,
    Themes.fromSeed({
      primary: '#6366f1',
      accent: '#7c3aed',
      mode: 'light',
      surface: '#ffffff',
      content: '#1d2129',
      info: '#3491fa',
      success: '#00b42a',
      warning: '#ff7d00',
      danger: '#f53f3f',
      radius: 'pill',
      borderWidth: '1.5px',
      shadow: 'brutal',
      backdropBlur: 'md',
      density: 'comfortable',
      fontFamily: 'Inter, sans-serif',
      recipe: {
        tonalMix: '14%',
        standardBgMix: '10%',
        standardBorderMix: '32%',
        hoverOpacity: 0.1,
        activeOpacity: 0.16,
        plainHoverOpacity: 0.6,
        plainActiveOpacity: 0.9,
      },
    }),
  )
  assertLiveCssTokenContract(
    'fromSeed(full-dark)',
    declared,
    Themes.fromSeed({
      primary: '#eaff68',
      accent: '#816ce0',
      mode: 'dark',
      radius: 'lg',
      shadow: 'soft',
      backdropBlur: 'lg',
      density: 'compact',
    }),
  )
})

test('toViewport', () => {
  expect(
    Themes.toViewport({
      '--mp-a': '30px',
      '--mp-b': '30px -30px',
      '--mp-c': '30px 30px 30px',
      '--mp-d': '30px 30px 30px 30px',
      '--mp-e': '10px',
      '--mp-f': '10.55px',
      '--mp-g': 'calc(100% - 30px)',
    }),
  ).toStrictEqual({
    '--mp-a': '8vmin',
    '--mp-b': '8vmin -8vmin',
    '--mp-c': '8vmin 8vmin 8vmin',
    '--mp-d': '8vmin 8vmin 8vmin 8vmin',
    '--mp-e': '2.666667vmin',
    '--mp-f': '2.813333vmin',
    '--mp-g': 'calc(100% - 8vmin)',
  })

  expect(
    Themes.toViewport(
      {
        '--mp-a': '30px',
        '--mp-b': '30px -30px',
        '--mp-c': '30px 30px 30px',
        '--mp-d': '30px 30px 30px 30px',
        '--mp-e': '10px',
        '--mp-f': '10.55px',
        '--mp-g': 'calc(100% - 30px)',
      },
      {
        viewportWidth: 750,
        viewportUnit: 'vw',
        unitPrecision: 4,
      },
    ),
  ).toStrictEqual({
    '--mp-a': '4vw',
    '--mp-b': '4vw -4vw',
    '--mp-c': '4vw 4vw 4vw',
    '--mp-d': '4vw 4vw 4vw 4vw',
    '--mp-e': '1.3333vw',
    '--mp-f': '1.4067vw',
    '--mp-g': 'calc(100% - 4vw)',
  })
})

test('toRem', () => {
  expect(
    Themes.toRem({
      '--mp-a': '30px',
      '--mp-b': '30px -30px',
      '--mp-c': '30px 30px 30px',
      '--mp-d': '30px 30px 30px 30px',
      '--mp-e': '10px',
      '--mp-f': '10.55px',
      '--mp-g': 'calc(100% - 30px)',
    }),
  ).toStrictEqual({
    '--mp-a': '1.875rem',
    '--mp-b': '1.875rem -1.875rem',
    '--mp-c': '1.875rem 1.875rem 1.875rem',
    '--mp-d': '1.875rem 1.875rem 1.875rem 1.875rem',
    '--mp-e': '0.625rem',
    '--mp-f': '0.659375rem',
    '--mp-g': 'calc(100% - 1.875rem)',
  })

  expect(
    Themes.toRem(
      {
        '--mp-a': '30px',
        '--mp-b': '30px -30px',
        '--mp-c': '30px 30px 30px',
        '--mp-d': '30px 30px 30px 30px',
        '--mp-e': '10px',
        '--mp-f': '10.55px',
        '--mp-g': 'calc(100% - 30px)',
      },
      {
        rootFontSize: 30,
        unitPrecision: 4,
      },
    ),
  ).toStrictEqual({
    '--mp-a': '1rem',
    '--mp-b': '1rem -1rem',
    '--mp-c': '1rem 1rem 1rem',
    '--mp-d': '1rem 1rem 1rem 1rem',
    '--mp-e': '0.3333rem',
    '--mp-f': '0.3517rem',
    '--mp-g': 'calc(100% - 1rem)',
  })
})

test('modal dark themes keep system surface and content defaults', () => {
  for (const theme of [Themes.default.dark]) {
    for (const key of [
      'dialog-background',
      'dialog-title-text-color',
      'dialog-content-text-color',
      'popup-content-background-color',
      'popup-overlay-background-color',
    ]) {
      expect(theme).not.toHaveProperty('--mp-' + key)
    }
  }
})

test('feedback dark themes inherit governed colors', () => {
  for (const theme of [Themes.default.dark]) {
    for (const key of ['message-color', 'message-background', 'loading-bar-color', 'loading-bar-error-color']) {
      expect(theme).not.toHaveProperty('--mp-' + key)
    }
    for (const status of ['info', 'success', 'warning', 'danger']) {
      expect(theme).not.toHaveProperty('--mp-message-' + status + '-background')
      expect(theme).not.toHaveProperty('--mp-message-' + status + '-color')
    }
  }
})

test('choice dark themes inherit governed colors without overriding geometry', () => {
  for (const theme of [Themes.default.dark]) {
    for (const component of ['checkbox', 'radio']) {
      for (const suffix of [
        'control-color',
        'control-color-checked',
        'control-color-disabled',
        'control-color-error',
        'label-text-color',
        'label-text-color-disabled',
      ]) {
        expect(theme).not.toHaveProperty('--mp-' + component + '-' + suffix)
      }
      expect(theme['--mp-' + component + '-control-size']).toBe('24px')
    }
  }
})

test('form details dark themes inherit semantic text colors', () => {
  for (const theme of [Themes.default.dark]) {
    expect(theme).not.toHaveProperty('--mp-form-details-error-message-color')
    expect(theme).not.toHaveProperty('--mp-form-details-extra-message-color')
  }
})

test('switch dark themes inherit paired semantic defaults', () => {
  for (const theme of [Themes.default.dark]) {
    for (const suffix of [
      'track-background',
      'track-active-background',
      'track-error-background',
      'handle-background',
      'handle-color',
      'text-color',
      'tonal-track-background',
      'tonal-unchecked-handle-background',
      'outline-border-color',
      'tonal-text-color',
      'tonal-handle-color',
    ]) {
      expect(theme).not.toHaveProperty('--mp-switch-' + suffix)
    }
  }
})

test('foundation dark themes inherit the governed defaults', () => {
  for (const theme of [Themes.default.dark]) {
    expect(theme).not.toHaveProperty('--mp-icon-size')
    for (const key of Object.keys(theme)) {
      expect(key).not.toMatch(/^--mp-(hover-overlay|paper|ripple|skeleton|space)-/)
    }
  }
})

test('current themes and tab colors use the shared contract', () => {
  expect(Themes).toHaveProperty('default.light')
  expect(Themes).toHaveProperty('default.dark')
  expect(Themes).toHaveProperty('firefly.dark')
  expect(Themes).not.toHaveProperty('maple')
  expect(Themes).not.toHaveProperty('tonal')
  for (const theme of [Themes.default.dark]) {
    for (const suffix of [
      'background',
      'title-text-color',
      'title-text-color-active',
      'muted-background',
      'border-color',
    ]) {
      expect(theme).not.toHaveProperty('--mp-tabs-' + suffix)
    }
  }
})

test('dark breadcrumb themes keep the documented semantic text and brand roles', () => {
  for (const theme of [Themes.default.dark]) {
    expect(theme['--mp-breadcrumb-item-color-active']).toBe('var(--mp-sys-color-action-primary)')
    expect(theme['--mp-breadcrumb-item-inactive-color']).toBe('var(--mp-sys-color-content-secondary)')
  }
})

test('Firefly keeps popover geometry across light and dark themes without rounding the arrow into a dot', () => {
  for (const theme of [Themes.firefly.light, Themes.firefly.dark]) {
    expect(theme['--mp-popover-border-radius']).toBe('var(--mp-sys-radius-md)')
    expect(theme['--mp-trigger-arrow-border-radius']).toBe('min(2px, var(--mp-sys-radius-sm))')
  }
  expect(Themes.default.dark['--mp-popover-border-radius']).toBe('2px')
})

test('brand forms separate action backgrounds from readable content colors', () => {
  for (const brand of [Themes.firefly]) {
    for (const theme of [brand.light, brand.dark]) {
      expect(theme['--mp-sys-color-content-primary']).not.toBe(theme['--mp-sys-color-action-primary'])
      expect(theme['--mp-sys-color-state-selected']).not.toBe(theme['--mp-sys-color-action-primary'])
      expect(theme['--mp-select-popup-option-background-color-selected']).toBe('var(--mp-sys-color-state-selected)')
      expect(theme['--mp-select-popup-option-text-color-selected']).toBe('var(--mp-sys-color-content-primary)')
      expect(theme['--mp-select-popup-option-check-color']).not.toBe('var(--mp-sys-color-action-primary)')
    }
  }
})

test('brand field variants keep distinct surfaces and readable focus/error roles', () => {
  for (const brand of [Themes.firefly]) {
    for (const theme of [brand.light, brand.dark]) {
      expect(theme['--mp-field-variant-filled-background-color']).not.toBe('transparent')
      expect(theme['--mp-field-variant-filled-background-color-hover']).not.toBe(
        theme['--mp-field-variant-filled-background-color-focus'],
      )
      expect(theme['--mp-field-variant-filled-background-color-focus']).not.toBe(
        theme['--mp-field-variant-filled-background-color'],
      )
      expect(theme['--mp-field-variant-standard-line-color']).not.toBe('transparent')
      expect(theme['--mp-field-variant-filled-background-color-error']).toBe('var(--mp-color-danger-light-1)')
      expect(theme['--mp-field-placeholder-text-color']).toBeDefined()
    }
  }
  const tokens = readFileSync(resolve(__dirname, '../../_components/selected-options/style/token.less'), 'utf8')
  expect(tokens).toContain('--mp-internal-selection-editor-accent: var(--mp-sys-color-content-primary)')
  expect(tokens).toContain(
    '--mp-internal-selection-editor-selected-background-color: var(--mp-sys-option-background-color-selected)',
  )
  expect(tokens).toContain('--mp-internal-selection-editor-option-border-radius: var(--mp-sys-option-border-radius)')
})

test('Firefly semantic foregrounds follow status colors while neutral body text remains readable', () => {
  const theme = Themes.firefly.light
  const rgb = (value) => {
    const values = value.match(/[\d.]+/g).map(Number)
    const alpha = values[3] ?? 1
    return values.slice(0, 3).map((channel) => channel * alpha + 255 * (1 - alpha))
  }
  const luminance = (value) =>
    rgb(value)
      .map((channel) => {
        const normalized = channel / 255
        return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4
      })
      .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0)
  const contrast = (foreground, background) => {
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
    return (values[0] + 0.05) / (values[1] + 0.05)
  }
  for (const role of ['brand', 'success', 'warning', 'danger']) {
    const target = role === 'brand' ? 'action-primary' : `status-${role}`
    expect(theme[`--mp-sys-color-content-${role}`]).toBe(`var(--mp-sys-color-${target})`)
  }
  expect(theme['--mp-sys-color-content-info']).toBe('rgb(182, 168, 251)')
  for (const background of ['rgb(255, 255, 255)', theme['--mp-sys-color-surface-muted']]) {
    expect(contrast(theme['--mp-sys-color-content-primary'], background)).toBeGreaterThanOrEqual(4.5)
  }
  expect(theme['--mp-sys-color-action-primary']).toBe('rgb(234, 255, 104)')
})

test('Firefly selection, hover and focus use tertiary violet roles while reserving yellow for primary actions', () => {
  const { light, dark } = Themes.firefly
  expect(light['--mp-sys-color-action-primary']).toBe('rgb(234, 255, 104)')
  expect(dark['--mp-sys-color-action-primary']).toBe('#EAFF68')
  expect(light['--mp-sys-color-state-hover']).toBe('rgba(207, 199, 255, 0.24)')
  expect(light['--mp-sys-color-state-selected']).toBe('rgba(207, 199, 255, 0.44)')
  expect(dark['--mp-sys-color-state-hover']).toBe('rgba(197, 184, 255, 0.14)')
  expect(dark['--mp-sys-color-state-selected']).toBe('#322D49')

  for (const [mode, theme] of [
    ['light', light],
    ['dark', dark],
  ]) {
    for (const suffix of [
      'radio-control-color-checked',
      'checkbox-control-color-checked',
      'switch-track-active-background',
      'slider-active-color',
      'slider-thumb-border-color',
      'field-focus-color',
      'field-variant-outline-border-color-focus',
      'field-variant-standard-line-color-focus',
      'date-calendar-selected-background',
      'date-calendar-today-color',
      'upload-active-color',
      'tabs-title-text-color-active',
      'nav-menu-active-color',
    ]) {
      expect(theme[`--mp-${suffix}`], `firefly/${mode}/${suffix}`).not.toBe('var(--mp-sys-color-action-primary)')
    }
    expect(theme['--mp-menu-option-background-color-selected']).toBe('var(--mp-sys-color-state-selected)')
    expect(theme['--mp-skeleton-card-background-color']).not.toBe(theme['--mp-sys-color-state-hover'])
  }
  expect(light['--mp-checkbox-control-color-checked']).toBe('rgb(207, 199, 255)')
  expect(light['--mp-radio-control-color-checked']).toBe('rgb(129, 108, 224)')
  expect(light['--mp-switch-track-background-color-active']).toBe('rgb(182, 168, 251)')
  expect(dark['--mp-checkbox-control-color-checked']).toBe('#CFC7FF')
  expect(dark['--mp-radio-control-color-checked']).toBe('#CFC7FF')
  expect(dark['--mp-switch-track-background-color-active']).toBe('#B6A8FB')
  expect(light['--mp-date-calendar-color-selected']).toBe('rgba(23, 34, 75, 1)')
  expect(dark['--mp-date-calendar-color-selected']).toBe('#111625')
})

// Compare resolved roles, including inherited dark overrides and Cedar token conversion.
test('Firefly links match the corresponding Button text foreground in both modes and prefixes', () => {
  for (const mode of ['light', 'dark']) {
    for (const prefix of ['mp', 'c']) {
      const theme = Object.fromEntries(
        Object.entries(Themes.firefly[mode]).map(([key, value]) => [
          key.replaceAll('--mp-', `--${prefix}-`),
          value.replaceAll('--mp-', `--${prefix}-`),
        ]),
      )
      theme[`--${prefix}-button-primary-color`] ??= `var(--${prefix}-sys-color-action-primary)`
      const resolve = (key, depth = 0) => {
        if (depth > 10) {
          throw new Error('Cyclic theme role')
        }
        const value = theme[key]
        const match = value?.match(/^var\((--[^)]+)\)$/)
        return match ? resolve(match[1], depth + 1) : value
      }
      for (const status of ['primary', 'secondary', 'tertiary']) {
        const link = resolve(`--${prefix}-link-text-color-${status}`)
        expect(link).toBeTruthy()
        expect(link).toBe(resolve(`--${prefix}-button-${status}-foreground-color`))
        expect(resolve(`--${prefix}-radio-status-${status}-color`)).toBe(
          resolve(`--${prefix}-button-${status}-foreground-color`),
        )
        expect(resolve(`--${prefix}-radio-status-${status}-background-color`)).toBe(
          resolve(`--${prefix}-button-${status}-color`),
        )
      }
      expect(resolve(`--${prefix}-radio-status-info-color`)).toBe(resolve(`--${prefix}-button-info-foreground-color`))
      expect(resolve(`--${prefix}-link-text-color-primary`)).not.toBe(resolve(`--${prefix}-link-text-color-tertiary`))
    }
  }
})
