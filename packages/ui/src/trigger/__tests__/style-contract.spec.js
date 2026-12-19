import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from 'vitest'

test('Trigger arrow clears inner borders per placement side and clamps tip radius', () => {
  const styles = readFileSync(resolve(import.meta.dirname, '../style/index.less'), 'utf8')

  expect(styles).toContain('min(var(--mp-trigger-arrow-border-radius), calc(var(--mp-trigger-arrow-size) * 0.25))')
  expect(styles).toMatch(
    /&__popup\[trigger-placement\^='top'\] &__arrow[\s\S]*?border-top:\s*none;\s*border-left:\s*none;\s*border-radius:\s*0 0 @trigger-arrow-tip-radius 0;/,
  )
  expect(styles).toMatch(
    /&__popup\[trigger-placement\^='bottom'\] &__arrow[\s\S]*?border-right:\s*none;\s*border-bottom:\s*none;\s*border-radius:\s*@trigger-arrow-tip-radius 0 0 0;/,
  )
  expect(styles).toMatch(
    /&__popup\[trigger-placement\^='left'\] &__arrow[\s\S]*?border-bottom:\s*none;\s*border-left:\s*none;\s*border-radius:\s*0 @trigger-arrow-tip-radius 0 0;/,
  )
  expect(styles).toMatch(
    /&__popup\[trigger-placement\^='right'\] &__arrow[\s\S]*?border-top:\s*none;\s*border-right:\s*none;\s*border-radius:\s*0 0 0 @trigger-arrow-tip-radius;/,
  )
})
