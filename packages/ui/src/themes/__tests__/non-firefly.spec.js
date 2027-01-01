import { createHash } from 'node:crypto'
import { expect, test } from 'vitest'
import Themes from '..'

test('non-Firefly theme palettes preserve the current semantic token contract', () => {
  const hashes = {}
  for (const brand of ['default']) {
    for (const mode of ['light', 'dark']) {
      // Normalize only the public-token rename so the original palette fingerprints
      // guard every value against the current semantic role baseline.
      const entries = Object.entries(Themes[brand][mode])
        .map(([key, value]) => [
          key === '--mp-switch-text-color-checked' ? '--mp-internal-switch-checked-text-color' : key,
          value,
        ])
        .sort(([a], [b]) => a.localeCompare(b))
      hashes[`${brand}.${mode}`] = createHash('sha256').update(JSON.stringify(entries)).digest('hex')
    }
  }
  expect(hashes).toMatchInlineSnapshot(`
    {
      "default.dark": "db26ce94064dc5a8b3ec473b076249bd505ab74fa66d489d31e75e4480b94200",
      "default.light": "990b2f9343624edc1adf1d6de1020294b5dd66554ce290156918fa531c6efb4e",
    }
  `)
})

// Non-default brand presets keep their original option shape in both modes via public tokens.
test.each(['firefly'])('%s retains rounded popup options without overriding internal tokens', (brand) => {
  for (const mode of ['light', 'dark']) {
    expect(Themes[brand][mode]['--mp-select-popup-option-border-radius']).toBe('var(--mp-sys-radius-lg)')
    expect(Themes[brand][mode]['--mp-sys-radius-sm']).toBe('12px')
    for (const key of Object.keys(Themes[brand][mode])) {
      expect(key).not.toMatch(/^--mp-(?:internal|selection-editor|selected-options|temporal-panel|field-presentation)-/)
    }
  }
})
