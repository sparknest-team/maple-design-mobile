import { shallowRef } from 'vue'
import config from '@config'
import { Themes, type StyleVars as ThemeStyleVars } from '@maple-design/ui-vue'
import { currentTheme, observeTheme } from './theme-state.js'

export type Theme = 'lightTheme' | 'darkTheme' | 'fireflyLightTheme' | 'fireflyDarkTheme'

const themes: readonly Theme[] = ['lightTheme', 'darkTheme', 'fireflyLightTheme', 'fireflyDarkTheme']

function isTheme(value: string | null): value is Theme {
  return value !== null && themes.includes(value as Theme)
}

export type ThemeScope = 'site' | 'demo'

export type StyleVars = ThemeStyleVars

function getSiteThemeKey() {
  return config?.themeKey as string
}

function getDemoThemeKey() {
  return (config?.demoThemeKey as string | undefined) ?? `${getSiteThemeKey()}_DEMO`
}

function getThemeStorageKey(scope: ThemeScope) {
  return scope === 'demo' ? getDemoThemeKey() : getSiteThemeKey()
}

function getPreferredTheme(): Theme {
  const defaultLightTheme = config?.defaultLightTheme
  const defaultDarkTheme = config?.defaultDarkTheme

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? defaultDarkTheme : defaultLightTheme
}

/** Site docs chrome theme (`themeKey`) vs mobile demo theme (`demoThemeKey`). */
export function getBrowserTheme(scope: ThemeScope = 'site'): Theme {
  const themeKey = getThemeStorageKey(scope)
  const storageTheme = window.localStorage.getItem(themeKey)

  if (isTheme(storageTheme)) {
    return storageTheme
  }

  // First visit for demo: seed from site theme so existing users keep the same look until they diverge.
  if (scope === 'demo') {
    const siteTheme = window.localStorage.getItem(getSiteThemeKey())
    const theme = isTheme(siteTheme) ? siteTheme : getPreferredTheme()
    window.localStorage.setItem(themeKey, theme)
    return theme
  }

  const theme = getPreferredTheme()
  window.localStorage.setItem(themeKey, theme)
  return theme
}

export function persistTheme(theme: Theme, scope: ThemeScope = 'site') {
  window.localStorage.setItem(getThemeStorageKey(scope), theme)
}

export function withSiteConfigNamespace(styleVars: Record<string, any>) {
  return Object.entries(styleVars).reduce(
    (styleVars, [key, value]) => {
      styleVars[`--site-config-${key}`] = value as string
      return styleVars
    },
    {} as Record<string, string>,
  )
}

export type ThemeBrand = 'default' | 'firefly'

export function isDarkTheme(theme: Theme | undefined): boolean {
  return Boolean(theme?.toLowerCase().includes('dark'))
}

export function getThemeBrand(theme: Theme | undefined): ThemeBrand {
  if (!theme) {
    return 'default'
  }
  if (theme.startsWith('firefly')) {
    return 'firefly'
  }
  return 'default'
}

export const currentThemePreset = shallowRef<StyleVars>(Themes.default.light as unknown as StyleVars)
export const currentStyleVars = shallowRef<Record<string, string>>({})
export { currentTheme }

const themeMap: Record<Theme, StyleVars> = {
  lightTheme: Themes.default.light as unknown as StyleVars,
  darkTheme: Themes.default.dark as unknown as StyleVars,
  fireflyLightTheme: Themes.firefly.light as unknown as StyleVars,
  fireflyDarkTheme: Themes.firefly.dark,
}

let appliedRootVars: string[] = []

function syncDocumentTheme(theme: Theme, preset: StyleVars) {
  if (typeof document === 'undefined') {
    return
  }
  const root = document.documentElement
  const mode = isDarkTheme(theme) ? 'dark' : 'light'
  const brand = getThemeBrand(theme)
  root.setAttribute('maple-theme', mode)
  root.dataset.theme = mode
  root.dataset.docsBrand = brand
  root.style.setProperty('color-scheme', mode)
  for (const key of appliedRootVars) {
    root.style.removeProperty(key)
  }
  const entries = Object.entries(preset)
  for (const [key, value] of entries) {
    root.style.setProperty(key, value)
  }
  appliedRootVars = entries.map(([key]) => key)
}

export function setTheme(theme: Theme) {
  const preset = themeMap[theme] ?? Themes.default.light
  currentThemePreset.value = preset
  currentStyleVars.value = getSiteStyleVars(theme)
  syncDocumentTheme(theme, preset)
  currentTheme.value = theme
}

export function onThemeChange(cb?: (theme: Theme) => void, scope: ThemeScope = 'site') {
  const theme = currentTheme.value ?? getBrowserTheme(scope)
  setTheme(theme)
  if (cb) {
    observeTheme(cb)
  }
}

export function getSiteStyleVars(theme: Theme) {
  return withSiteConfigNamespace(
    config[theme] ||
      (theme === 'fireflyLightTheme' ? config.lightTheme : theme === 'fireflyDarkTheme' ? config.darkTheme : {}) ||
      {},
  )
}

export function setColorScheme(theme: Theme) {
  document.documentElement.style.setProperty('color-scheme', theme.toLowerCase().includes('dark') ? 'dark' : 'light')
}
