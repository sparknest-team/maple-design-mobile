import { convert } from './convert'
import { createBrandDark } from './create-brand-dark'
import defaultDark from './dark'
import fireflyLight from './firefly-light'
import { fromSeed } from './from-seed'
import { toRem } from './toRem'
import { toViewport } from './toViewport'

const defaultLight = {
  '--mp-color-scheme': 'light',
  '--mp-field-focus-color': 'var(--mp-sys-color-action-primary)',
  '--mp-field-error-color': 'var(--mp-sys-color-content-danger)',
  '--mp-field-variant-outline-border-color-focus': 'var(--mp-sys-color-action-primary)',
  '--mp-brand-1': '#e8fffb',
  '--mp-brand-2': '#b0f2e9',
  '--mp-brand-3': '#7de5db',
  '--mp-brand-4': '#4fd8cf',
  '--mp-brand-5': '#25cbc5',
  '--mp-brand-6': '#00bebe',
  '--mp-brand-7': '#009ca2',
  '--mp-brand-8': '#007c85',
  '--mp-brand-9': '#005e69',
  '--mp-brand-10': '#00424d',
  '--mp-primary-1': '#e8fffb',
  '--mp-primary-2': '#b0f2e9',
  '--mp-primary-3': '#7de5db',
  '--mp-primary-4': '#4fd8cf',
  '--mp-primary-5': '#25cbc5',
  '--mp-primary-6': '#00bebe',
  '--mp-primary-7': '#009ca2',
  '--mp-primary-8': '#007c85',
  '--mp-primary-9': '#005e69',
  '--mp-primary-10': '#00424d',
} as const

const Themes = {
  default: { light: defaultLight, dark: defaultDark },
  firefly: { light: fireflyLight, dark: createBrandDark(fireflyLight, 'firefly') },
  fromSeed,
  toViewport,
  toRem,
  convert,
}

export const _ThemesComponent: null = null

export type {
  FromSeedOptions,
  ThemeBlurPreset,
  ThemeDensityPreset,
  ThemeRadiusPreset,
  ThemeSeed,
  ThemeSeedRecipe,
  ThemeShadowPreset,
} from './from-seed'
export { fromSeed }
export default Themes
