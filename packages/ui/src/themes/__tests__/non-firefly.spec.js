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
      "default.dark": "6fceed9ac3e3239683a02e6bcd859b3ef17771d088b6c51dbf7bccb6b975fca8",
      "default.light": "9369c6fc28488e944dc0983eb5c038927ba72e6ea3f21baaf31ba9e343959880",
    }
  `)
})

// Non-default brand presets keep their original option shape in both modes.
test.each(['firefly'])('%s retains rounded popup options', (brand) => {
  for (const mode of ['light', 'dark']) {
    expect(Themes[brand][mode]['--mp-select-popup-option-border-radius']).toBe('var(--mp-sys-radius-lg)')
    expect(Themes[brand][mode]['--mp-selection-editor-option-radius']).toBe('var(--mp-selection-editor-radius)')
  }
})
