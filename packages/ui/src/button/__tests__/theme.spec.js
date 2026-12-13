import { expect, test } from 'vitest'
import Themes from '../../themes'

test('dark Button inherits its shared color roles', () => {
  for (const theme of [Themes.default.dark]) {
    expect(Object.keys(theme).filter((key) => /^--mp-button-.*color$/.test(key))).toEqual([])
  }
})

test('Firefly separates yellow primary, neutral secondary and violet tertiary roles', () => {
  const light = Themes.firefly.light
  const dark = Themes.firefly.dark
  expect(light['--mp-button-primary-foreground-color']).toBe('var(--mp-button-primary-color)')
  expect(light['--mp-button-primary-standard-text-color']).toBe('rgba(23, 34, 75, 0.82)')
  expect(light['--mp-sys-color-content-info']).toBe('rgb(182, 168, 251)')
  expect(light['--mp-button-info-foreground-color']).toBe('var(--mp-sys-color-content-info)')
  expect(dark['--mp-button-primary-standard-text-color']).toBe('var(--mp-button-primary-foreground-color)')
  expect(dark['--mp-button-info-foreground-color']).toBe('var(--mp-sys-color-status-info)')
  expect(light['--mp-button-secondary-color']).toBe('rgba(23, 34, 75, 0.08)')
  expect(light['--mp-button-secondary-foreground-color']).toBe('rgba(23, 34, 75, 1)')
  expect(light['--mp-button-secondary-tonal-color']).toBe('rgba(23, 34, 75, 0.04)')
  expect(light['--mp-button-tertiary-color']).toBe('rgb(207, 199, 255)')
  expect(light['--mp-button-tertiary-foreground-color']).toBe('rgb(154, 137, 235)')
  expect(light['--mp-button-tertiary-text-color']).toBe('rgba(23, 34, 75, 1)')
  expect(dark['--mp-button-primary-foreground-color']).toBe('var(--mp-sys-color-action-primary)')
  expect(dark['--mp-button-secondary-color']).toBe(dark['--mp-sys-color-content-secondary'])
  expect(dark['--mp-button-secondary-foreground-color']).toBe(dark['--mp-sys-color-content-secondary'])
  expect(dark['--mp-button-tertiary-color']).toBe('#4D437A')
  expect(dark['--mp-button-tertiary-foreground-color']).toBe('#C5B8FF')
  expect(dark['--mp-button-tertiary-foreground-color']).not.toBe('var(--mp-button-primary-color)')
  for (const theme of [light, dark]) {
    expect(theme['--mp-button-tertiary-color']).not.toBe(theme['--mp-button-secondary-color'])
    expect(Number(theme['--mp-button-state-opacity-active'] ?? 0.12)).toBeLessThanOrEqual(0.12)
  }
})
