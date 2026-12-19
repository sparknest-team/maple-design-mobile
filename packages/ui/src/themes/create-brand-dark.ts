import type { StyleVars } from '../theme-provider'
import defaultDark from './dark'

type Brand = 'firefly'

// Maple adaptation of the captured light brand. This is not a Horo dark-mode sample.
export function createBrandDark(light: StyleVars, _brand: Brand = 'firefly'): StyleVars {
  const page = '#111625'
  const surface = '#1A2236'
  const overlay = '#222C43'
  const muted = '#252F45'
  const text = '#EBEEFF'
  const secondary = '#BDC5DF'
  const tertiary = '#939DBA'
  const disabled = '#626F8A'
  const border = '#465674'
  const divider = '#33415D'
  const accent = '#C5B8FF'
  const action = '#EAFF68'
  const pressed = '#CFDF26'
  const onAction = '#111625'
  const info = accent
  const success = '#74DB9F'
  const warning = '#FFC76B'
  const danger = '#FF927F'
  const field = muted
  const focus = accent
  const dark: StyleVars = { ...defaultDark, ...light, '--mp-color-scheme': 'dark' }
  const set = (key: string, value: string) => {
    dark[`--mp-${key}`] = value
  }
  const aliases = (keys: string[], value: string) => keys.forEach((key) => set(key, value))

  aliases(['color-body', 'sys-color-surface-page', 'color-bg-1'], page)
  aliases(['color-bg-2', 'sys-color-surface-default'], surface)
  set('switch-handle-background-color', text)
  set('switch-handle-color', onAction)
  aliases(['color-bg-3', 'sys-color-surface-raised'], muted)
  aliases(['color-bg-4', 'color-bg-5', 'sys-color-surface-overlay'], overlay)
  aliases(
    [
      'color-fill-1',
      'color-fill-2',
      'color-fill-3',
      'color-fill-4',
      'sys-color-surface-muted',
      'switch-track-background-color',
      'slider-track-color',
      'progress-track-color',
      'progress-group-track-color',
      'skeleton-card-background-color',
      'skeleton-avatar-background-color',
      'skeleton-title-background-color',
    ],
    muted,
  )
  set('sys-color-state-hover', 'rgba(197, 184, 255, 0.14)')
  aliases(['color-text', 'color-text-1', 'sys-color-content-primary'], text)
  aliases(['color-text-2', 'sys-color-content-secondary'], secondary)
  aliases(['color-text-3', 'sys-color-content-tertiary', 'field-control-text-color-disabled'], tertiary)
  aliases(
    [
      'color-text-4',
      'color-text-disabled',
      'sys-color-content-disabled',
      'sys-color-content-decorative',
      'checkbox-control-color-disabled',
      'radio-control-color-disabled',
    ],
    disabled,
  )
  aliases(
    ['checkbox-control-color-checked', 'radio-control-color-checked', 'switch-track-active-background-color'],
    accent,
  )
  aliases(['color-border-1', 'sys-color-border-subtle'], divider)
  aliases(['color-border-2', 'sys-color-border-default'], border)
  aliases(['color-border-3', 'color-border-4', 'sys-color-border-strong'], tertiary)
  aliases(['color-primary', 'sys-color-action-primary'], action)
  set('sys-color-content-on-action', onAction)
  set('sys-color-accent', accent)
  set('sys-color-content-accent', accent)
  set('sys-color-content-on-accent', onAction)
  set('sys-color-content-brand', 'var(--mp-sys-color-action-primary)')
  set('button-primary-foreground-color', 'var(--mp-sys-color-action-primary)')
  set('button-primary-standard-text-color', 'var(--mp-button-primary-foreground-color)')
  set('button-solid-text-color', onAction)
  aliases(
    [
      'alert-default-solid-color',
      'message-default-primary-content-color',
      'message-default-primary-icon-color',
      'message-default-primary-close-color',
      'message-default-info-content-color',
      'message-default-info-icon-color',
      'message-default-info-close-color',
      'message-default-success-content-color',
      'message-default-success-icon-color',
      'message-default-success-close-color',
      'message-default-warning-content-color',
      'message-default-warning-icon-color',
      'message-default-warning-close-color',
      'message-default-danger-content-color',
      'message-default-danger-icon-color',
      'message-default-danger-close-color',
      'badge-text-color',
      'badge-status-primary-text-color',
      'badge-status-secondary-text-color',
      'badge-status-info-text-color',
      'badge-status-success-text-color',
      'badge-status-warning-text-color',
      'badge-status-danger-text-color',
      'tooltip-status-primary-text-color',
      'tooltip-status-info-text-color',
      'tooltip-status-success-text-color',
      'tooltip-status-warning-text-color',
      'tooltip-status-danger-text-color',
      'notice-bar-info-color',
      'notice-bar-success-color',
      'notice-bar-warning-color',
      'notice-bar-danger-color',
      'tag-status-primary-text-color',
      'tag-status-secondary-text-color',
      'tag-status-info-text-color',
      'tag-status-success-text-color',
      'tag-status-warning-text-color',
      'tag-status-danger-text-color',
    ],
    onAction,
  )
  aliases(['badge-status-tertiary-text-color', 'tag-status-tertiary-text-color'], text)
  aliases(
    [
      'button-default-text-color',
      'alert-default-default-color',
      'message-default-default-content-color',
      'message-default-default-icon-color',
      'message-default-default-close-color',
      'badge-status-default-text-color',
      'tag-variant-default-default-text-color',
    ],
    onAction,
  )
  aliases(['steps-circle-item-icon-text-color-process', 'steps-circle-item-icon-text-color-error'], onAction)
  aliases(
    [
      'button-default-color',
      'alert-default-default-background-color',
      'message-default-default-background-color',
      'badge-status-default-background-color',
      'tag-variant-default-default-background-color',
    ],
    text,
  )
  aliases(['badge-status-secondary-background-color', 'tag-status-secondary-background-color'], secondary)
  aliases(['badge-status-tertiary-background-color', 'tag-status-tertiary-background-color'], '#4D437A')
  set(
    'badge-variant-tonal-status-primary-background-color',
    'color-mix(in srgb, var(--mp-sys-color-action-primary) 18%, transparent)',
  )
  set('badge-variant-tonal-status-primary-text-color', 'var(--mp-sys-color-action-primary)')
  set(
    'badge-variant-tonal-status-tertiary-background-color',
    'color-mix(in srgb, var(--mp-button-tertiary-foreground-color) 18%, transparent)',
  )
  aliases(
    ['badge-variant-tonal-status-tertiary-text-color', 'badge-variant-outline-status-tertiary-text-color'],
    accent,
  )
  set('tag-default-background-color-hover', 'var(--mp-sys-color-state-selected)')
  set(
    'tag-variant-tonal-status-primary-background-color',
    'color-mix(in srgb, var(--mp-sys-color-action-primary) 18%, transparent)',
  )
  set('tag-variant-tonal-status-primary-text-color', 'var(--mp-sys-color-action-primary)')
  set('tag-variant-tonal-status-tertiary-background-color', 'color-mix(in srgb, #C5B8FF 18%, transparent)')
  aliases(['tag-variant-tonal-status-tertiary-text-color', 'tag-variant-outline-status-tertiary-color'], accent)
  aliases(['button-primary-disabled-color'], border)
  aliases(['button-disabled-solid-text-color'], secondary)
  aliases(['button-primary-state-layer-color', 'button-default-state-layer-color'], onAction)
  set('button-tertiary-state-layer-color', 'var(--mp-sys-color-content-on-dark)')
  set('button-state-opacity-active', '0.12')
  aliases(['sys-color-state-selected', 'color-primary-light-1'], '#322D49')
  set('button-secondary-color', secondary)
  set('button-secondary-foreground-color', secondary)
  set('button-tertiary-color', '#4D437A')
  set('button-tertiary-foreground-color', accent)
  set('button-tertiary-text-color', text)
  set('button-tertiary-tonal-color', 'color-mix(in srgb, var(--mp-button-tertiary-foreground-color) 18%, transparent)')
  aliases(['radio-control-color-checked', 'checkbox-control-color-checked', 'slider-active-color'], '#CFC7FF')
  set('checkbox-mark-color', onAction)
  set('switch-track-active-background-color', '#B6A8FB')
  aliases(
    [
      'checkbox-status-default-color',
      'radio-status-default-color',
      'radio-status-default-background-color',
      'switch-status-default-color',
    ],
    text,
  )
  aliases(
    [
      'checkbox-status-default-text-color',
      'radio-status-default-text-color',
      'switch-status-default-text-color',
      'checkbox-status-primary-text-color',
      'radio-status-primary-text-color',
      'switch-status-primary-text-color',
      'switch-status-primary-handle-color',
      'checkbox-status-secondary-text-color',
      'radio-status-secondary-text-color',
      'switch-status-secondary-text-color',
      'switch-status-secondary-handle-color',
      'checkbox-status-info-text-color',
      'radio-status-info-text-color',
      'switch-status-info-text-color',
      'switch-status-info-handle-color',
      'checkbox-status-success-text-color',
      'radio-status-success-text-color',
      'switch-status-success-text-color',
      'switch-status-success-handle-color',
      'checkbox-status-warning-text-color',
      'radio-status-warning-text-color',
      'switch-status-warning-text-color',
      'switch-status-warning-handle-color',
      'checkbox-status-danger-text-color',
      'radio-status-danger-text-color',
      'switch-status-danger-text-color',
      'switch-status-danger-handle-color',
    ],
    onAction,
  )
  set('switch-status-default-handle-background-color', surface)
  set('switch-status-default-handle-color', text)
  aliases(['radio-status-primary-color', 'radio-status-primary-background-color'], action)
  aliases(
    [
      'checkbox-status-secondary-color',
      'radio-status-secondary-color',
      'radio-status-secondary-background-color',
      'switch-status-secondary-color',
    ],
    secondary,
  )
  set('radio-status-tertiary-color', accent)
  aliases(
    ['checkbox-status-tertiary-color', 'radio-status-tertiary-background-color', 'switch-status-tertiary-color'],
    '#4D437A',
  )
  aliases(
    ['checkbox-status-tertiary-text-color', 'radio-status-tertiary-text-color', 'switch-status-tertiary-text-color'],
    text,
  )
  set('switch-status-tertiary-handle-color', onAction)
  aliases(['radio-status-info-color', 'radio-status-info-background-color'], info)
  set('slider-thumb-border-color', accent)
  set('date-picker-range-background-color', '#322D49')
  set('field-variant-outline-background-color', field)
  aliases(['field-variant-filled-background-color', 'field-variant-filled-background-color-disabled'], muted)
  aliases(
    [
      'field-variant-outline-border-color',
      'field-variant-outline-border-color-hover',
      'field-variant-outline-border-color-disabled',
    ],
    'transparent',
  )
  aliases(
    [
      'field-variant-outline-border-color-focus',
      'field-variant-standard-line-color-focus',
      'field-focus-color',
      'button-focus-color',
      'back-top-focus-color',
      'carousel-focus-color',
      'ellipsis-focus-color',
      'rate-focus-color',
      'pagination-focus-color',
      'nav-menu-active-color',
      'select-popup-option-check-color',
      'cascader-item-check-color',
      'tabs-title-text-color-active',
      'tab-bar-item-active-color',
      'breadcrumb-item-active-color',
      'index-bar-list-item-color',
      'date-input-trigger-outline-color',
      'date-range-picker-value-active-color',
      'picker-option-check-color',
      'loading-color',
      'loading-desc-color',
      'loading-bar-color',
      'pull-refresh-color',
      'progress-default-color',
    ],
    focus,
  )
  set('breadcrumb-link-text-color-hover', '#CFC7FF')
  set('date-picker-range-preview-outline', `1px dashed ${focus}`)
  aliases(
    [
      'menu-option-selected-background-color',
      'select-popup-option-background-color-selected',
      'select-popup-option-background-color-selected-hover',
      'cascader-item-background-color-active',
      'tab-bar-item-variant-active-background-color',
      'pagination-active-background-color',
    ],
    'var(--mp-sys-color-state-selected)',
  )
  aliases(
    [
      'cascader-item-background-color-hover',
      'cascader-checkbox-background-color-hover',
      'pagination-hover-background-color',
      'breadcrumb-background-color-hover',
    ],
    'var(--mp-sys-color-state-hover)',
  )
  aliases(
    [
      'select-popup-option-text-color-selected',
      'cascader-item-text-color-active',
      'tab-bar-item-variant-active-color',
      'pagination-active-color',
    ],
    'var(--mp-sys-color-content-primary)',
  )
  set('field-variant-filled-background-color-hover', '#2E2B46')
  set('field-variant-filled-background-color-focus', '#3C4764')
  set('field-variant-filled-background-color-error', 'var(--mp-color-danger-light-1)')
  aliases(['field-variant-standard-line-color'], tertiary)
  aliases(['field-error-color', 'field-variant-outline-border-color-error', 'field-status-danger-color'], danger)
  set('field-status-primary-color', action)
  set('field-status-secondary-color', secondary)
  set('field-status-tertiary-color', accent)
  set('field-status-info-color', info)
  set('field-status-success-color', success)
  set('field-status-warning-color', warning)
  set('field-caret-color', accent)
  set('field-placeholder-text-color', secondary)
  set('sys-color-scrim', 'rgba(0, 0, 0, 0.64)')
  set('temporal-panel-summary-active-color', accent)
  aliases(['date-picker-main-color', 'date-picker-header-color'], text)
  set('date-picker-body-background-color', overlay)
  set('date-picker-title-background-color', overlay)
  set('date-picker-title-color', text)
  set('date-picker-title-hint-color', tertiary)
  set('day-picker-head-item-color', secondary)
  set('time-picker-body-background-color', overlay)
  set('date-calendar-selected-background-color', '#CFC7FF')
  set('date-calendar-selected-color', '#111625')
  set('date-calendar-today-color', accent)
  set('picker-option-text-color', tertiary)
  set('picker-option-active-text-color', text)
  set('upload-duration-background-color', 'rgba(0, 0, 0, 0.72)')
  set('upload-duration-color', '#FFFFFF')
  set('upload-background-color', muted)
  set('upload-active-color', accent)
  set('upload-error-color', danger)
  aliases(
    [
      'rate-status-primary-color',
      'slider-status-primary-color',
      'upload-status-primary-color',
      'signature-status-primary-color',
    ],
    action,
  )
  aliases(
    [
      'rate-status-tertiary-color',
      'slider-status-tertiary-color',
      'upload-status-tertiary-color',
      'signature-status-tertiary-color',
    ],
    accent,
  )
  aliases(
    ['rate-status-info-color', 'slider-status-info-color', 'upload-status-info-color', 'signature-status-info-color'],
    info,
  )

  const statusContent: Record<string, string> = {
    info: 'var(--mp-sys-color-status-info)',
    success: 'var(--mp-sys-color-status-success)',
    warning: 'var(--mp-sys-color-status-warning)',
    danger: 'var(--mp-sys-color-status-danger)',
  }
  for (const [status, color, weak] of [
    ['info', info, '#263149'],
    ['success', success, '#20392D'],
    ['warning', warning, '#3B3022'],
    ['danger', danger, '#3E2A2E'],
  ]) {
    aliases([`color-${status}`, `sys-color-status-${status}`], color)
    set(`sys-color-content-${status}`, statusContent[status])
    set(`button-${status}-foreground-color`, statusContent[status])
    aliases([`color-${status}-light-1`, `button-${status}-disabled-color`], weak)
  }
  // Standard CSS #rrggbb hex palette steps (bare RGB channel tuples are retired).
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
  const toHex = (arr: number[]) =>
    '#' +
    arr
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  const mix = (a: number[], b: number[], amount: number) => toHex(a.map((v, i) => v + (b[i] - v) * amount))
  for (const [palette, color] of [
    ['brand', action],
    ['primary', action],
    ['info', info],
    ['blue', info],
    ['success', success],
    ['warning', warning],
    ['danger', danger],
  ]) {
    const channels = rgb(color)
    for (const [i, amount] of [0.08, 0.14, 0.38, 0.55, 0.75, 1].entries()) {
      set(`${palette}-${i + 1}`, mix(rgb(page), channels, amount))
    }
    for (const [i, amount] of [0.12, 0.26, 0.44, 0.68].entries()) {
      set(`${palette}-${i + 7}`, mix(channels, [255, 255, 255], amount))
    }
  }
  set('primary-7', pressed.toLowerCase())
  return dark
}
