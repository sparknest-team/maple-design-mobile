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
          key === '--mp-switch-checked-text-color' ? '--mp-internal-switch-checked-text-color' : key,
          value,
        ])
        .sort(([a], [b]) => a.localeCompare(b))
      hashes[`${brand}.${mode}`] = createHash('sha256').update(JSON.stringify(entries)).digest('hex')
    }
  }
  expect(hashes).toMatchInlineSnapshot(`
    {
      "default.dark": "47f0f26fcdc8326ee8dc6efaa3f83fe8f8523615325ea1fc4b985f9c9a876f4e",
      "default.light": "234256a58194185dda938f65083e0b4a6f06c578ad366a3422f96550506193e6",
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
