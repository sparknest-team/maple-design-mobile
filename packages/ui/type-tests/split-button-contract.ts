import type { SplitButtonActionProps, SplitButtonProps } from '@maple-design/ui-vue'
import type { SplitButtonActionProps as SubpathButtonProps } from '@maple-design/ui-vue/split-button'

const button: SplitButtonActionProps = { title: 'Save', onClick: (event: MouseEvent) => void event }
const trigger: SubpathButtonProps = {
  'aria-label': 'More',
  'aria-labelledby': 'label',
  onFocus: (event: FocusEvent) => void event,
}
const split: SplitButtonProps = { buttonProps: button, triggerButtonProps: trigger }
// @ts-expect-error Accessible labels must be strings.
const invalid: SplitButtonActionProps = { 'aria-label': 42 }
void [split, invalid]
