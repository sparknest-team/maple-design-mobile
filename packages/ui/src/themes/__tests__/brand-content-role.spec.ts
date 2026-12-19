import { expect, test } from 'vitest'
import Themes from '..'

test.each(['firefly'] as const)('%s semantic text follows its action and status colors in both modes', (brand) => {
  for (const mode of ['light', 'dark'] as const) {
    const theme = Themes[brand][mode]
    expect(theme['--mp-sys-color-content-brand']).toBe('var(--mp-sys-color-action-primary)')
    expect(theme['--mp-button-primary-foreground-color']).toBe(
      mode === 'dark' ? 'var(--mp-sys-color-action-primary)' : 'var(--mp-button-primary-color)',
    )
    const roles = {
      success: 'var(--mp-sys-color-status-success)',
      warning: 'var(--mp-sys-color-status-warning)',
      danger: 'var(--mp-sys-color-status-danger)',
    }
    for (const [status, role] of Object.entries(roles)) {
      expect(theme[`--mp-sys-color-content-${status}`]).toBe(role)
      expect(theme[`--mp-button-${status}-foreground-color`]).toBe(
        mode === 'dark' ? role : `var(--mp-button-${status}-color)`,
      )
    }
    expect(theme['--mp-sys-color-content-info']).toBe(
      mode === 'dark' ? 'var(--mp-sys-color-status-info)' : 'rgb(182, 168, 251)',
    )
    expect(theme['--mp-button-info-foreground-color']).toBe(
      mode === 'dark' ? 'var(--mp-sys-color-status-info)' : 'var(--mp-sys-color-content-info)',
    )
    expect(theme['--mp-checkbox-control-color-checked']).toBe(mode === 'dark' ? '#CFC7FF' : 'rgb(207, 199, 255)')
    expect(theme['--mp-date-calendar-selected-background-color']).toBe(
      mode === 'dark' ? '#CFC7FF' : 'rgb(207, 199, 255)',
    )
  }
})
