export interface PresetMapleOptions {
  tailwindVersion?: 3 | 4
  screens?: boolean | PresetMapleScreens
  fontSize?: boolean | PresetMapleFontSize
  colors?: boolean | PresetMapleColors
}

export interface PresetMapleScreens {
  sm?: string | number
  md?: string | number
  lg?: string | number
  xl?: string | number
}

export interface PresetMapleFontSize {
  xs?: string
  sm?: string
  md?: string
  lg?: string
}

export interface PresetMapleColors {
  body?: string
  primary?: string
  info?: string
  warning?: string
  danger?: string
  success?: string
  disabled?: string
  accent?: string
  surface?: string
  'surface-raised'?: string
  'surface-muted'?: string
  content?: string
  'content-secondary'?: string
  border?: string
}

function getSpacing() {
  return Object.fromEntries(Array.from({ length: 201 }, (_, value) => [String(value), `${value}px`]))
}

function getScreens(options: PresetMapleOptions = {}) {
  const { screens = true } = options

  if (!screens) {
    return
  }

  const defaultScreens: PresetMapleScreens = {
    sm: '768px',
    md: '992px',
    lg: '1200px',
    xl: '1920px',
  }

  if (screens === true) {
    return defaultScreens
  }

  return {
    ...defaultScreens,
    ...screens,
  }
}

function getFontSize(options: PresetMapleOptions = {}) {
  const { fontSize = true } = options

  if (!fontSize) {
    return
  }

  const defaultFontSize: PresetMapleFontSize = {
    xs: 'var(--mp-font-size-xs)',
    sm: 'var(--mp-font-size-sm)',
    md: 'var(--mp-font-size-md)',
    lg: 'var(--mp-font-size-lg)',
  }

  if (fontSize === true) {
    return defaultFontSize
  }

  return {
    ...defaultFontSize,
    ...fontSize,
  }
}

function getColors(options: PresetMapleOptions = {}) {
  const { colors = true } = options

  if (!colors) {
    return
  }

  const defaultColors: Omit<PresetMapleColors, 'body' | 'disabled'> = {
    primary: 'var(--mp-sys-color-action-primary)',
    info: 'var(--mp-sys-color-status-info)',
    warning: 'var(--mp-sys-color-status-warning)',
    danger: 'var(--mp-sys-color-status-danger)',
    success: 'var(--mp-sys-color-status-success)',
    accent: 'var(--mp-sys-color-accent)',
    surface: 'var(--mp-sys-color-surface-default)',
    'surface-raised': 'var(--mp-sys-color-surface-raised)',
    'surface-muted': 'var(--mp-sys-color-surface-muted)',
    content: 'var(--mp-sys-color-content-primary)',
    'content-secondary': 'var(--mp-sys-color-content-secondary)',
    border: 'var(--mp-sys-color-border-default)',
  }

  if (colors === true) {
    return defaultColors
  }

  const { body: _body, disabled: _disabled, ...customColors } = colors
  return { ...defaultColors, ...customColors }
}

function getDisabled(options: PresetMapleOptions = {}) {
  const { colors = true } = options
  if (!colors) {
    return
  }
  return colors === true
    ? 'var(--mp-sys-color-surface-disabled)'
    : (colors.disabled ?? 'var(--mp-sys-color-surface-disabled)')
}

function getBody(options: PresetMapleOptions = {}) {
  const { colors = true } = options
  if (!colors) {
    return
  }
  return colors === true ? 'var(--mp-sys-color-surface-page)' : (colors.body ?? 'var(--mp-sys-color-surface-page)')
}

export function presetMaple(options: PresetMapleOptions = {}) {
  const body = getBody(options)
  const disabled = getDisabled(options)

  return {
    prefix: options.tailwindVersion === 4 ? 'mp' : 'mp-',
    corePlugins: {
      boxShadow: false,
      boxShadowColor: false,
    },
    theme: {
      extend: {
        colors: getColors(options),
        backgroundColor: body || disabled ? { body, disabled } : undefined,
        textColor: disabled ? { disabled } : undefined,
        screens: getScreens(options),
        fontSize: getFontSize(options),
        spacing: getSpacing(),
        borderRadius: {
          sm: 'var(--mp-sys-radius-sm)',
          md: 'var(--mp-sys-radius-md)',
          lg: 'var(--mp-sys-radius-lg)',
          pill: 'var(--mp-sys-radius-pill)',
          control: 'var(--mp-sys-control-border-radius)',
          popup: 'var(--mp-sys-popup-border-radius)',
          card: 'var(--mp-sys-surface-card-border-radius)',
        },
      },
    },
  }
}
