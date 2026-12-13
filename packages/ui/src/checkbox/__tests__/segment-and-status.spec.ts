import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Checkbox, { CheckboxGroup } from '..'
import Radio, { RadioGroup } from '../../radio'
import { radioGroupProps, radioProps } from '../../radio/props'
import Switch from '../../switch'
import { switchProps } from '../../switch/props'
import { semanticStatuses } from '../../utils/constants'
import { checkboxGroupProps, checkboxProps } from '../props'

test('Radio and Checkbox validate default/capsule/enclosed/outline variants and reject removed self-named or button variants', () => {
  expect((radioProps.variant as any).validator?.('default')).toBe(true)
  expect((radioProps.variant as any).validator?.('capsule')).toBe(true)
  expect((radioProps.variant as any).validator?.('enclosed')).toBe(true)
  expect((radioProps.variant as any).validator?.('outline')).toBe(true)
  expect((radioProps.variant as any).validator?.('radio')).toBe(false)
  expect((radioProps.variant as any).validator?.('button')).toBe(false)

  expect((checkboxProps.variant as any).validator?.('default')).toBe(true)
  expect((checkboxProps.variant as any).validator?.('capsule')).toBe(true)
  expect((checkboxProps.variant as any).validator?.('enclosed')).toBe(true)
  expect((checkboxProps.variant as any).validator?.('outline')).toBe(true)
  expect((checkboxProps.variant as any).validator?.('checkbox')).toBe(false)
  expect((checkboxProps.variant as any).validator?.('button')).toBe(false)
})

test('Radio, Checkbox and Switch validate all SemanticStatus values', () => {
  for (const props of [radioProps, radioGroupProps, checkboxProps, checkboxGroupProps, switchProps]) {
    for (const status of semanticStatuses) {
      expect((props.status as any).validator?.(status)).toBe(true)
    }
    expect((props.status as any).validator?.('invalid-status')).toBe(false)
  }
})

test('RadioGroup propagates capsule/enclosed variant, size and status while allowing child status override', () => {
  const wrapper = mount({
    components: { Radio, RadioGroup },
    template: `
      <RadioGroup edit-mode="direct" model-value="day" variant="capsule" size="lg" status="success" aria-label="周期">
        <Radio edit-mode="direct" value="day">日</Radio>
        <Radio edit-mode="direct" value="week" status="danger">周</Radio>
      </RadioGroup>
    `,
  })
  try {
    const group = wrapper.find('[role="radiogroup"]')
    expect(group.classes().some((c) => c.endsWith('--segment'))).toBe(true)
    expect(group.classes().some((c) => c.endsWith('--variant-capsule'))).toBe(true)
    expect(group.classes().some((c) => c.endsWith('--size-lg'))).toBe(true)

    const items = wrapper.findAll('label')
    expect(items[0].classes().some((c) => c.endsWith('--segment'))).toBe(true)
    expect(items[0].classes().some((c) => c.endsWith('--variant-capsule'))).toBe(true)
    expect(items[0].classes().some((c) => c.endsWith('--status-success'))).toBe(true)
    expect(items[1].classes().some((c) => c.endsWith('--status-danger'))).toBe(true)
  } finally {
    wrapper.unmount()
  }
})

test('CheckboxGroup renders capsule/enclosed segments, inherits status and toggles selection', async () => {
  const values: unknown[] = []
  const wrapper = mount({
    components: { Checkbox, CheckboxGroup },
    setup() {
      return {
        onChange: (next: unknown) => values.push(next),
      }
    },
    template: `
      <CheckboxGroup
        edit-mode="direct"
        :default-value="['day']"
        variant="enclosed"
        size="sm"
        status="warning"
        aria-label="多选周期"
        @change="onChange"
      >
        <Checkbox edit-mode="direct" value="day">日</Checkbox>
        <Checkbox edit-mode="direct" value="week" status="info">周</Checkbox>
      </CheckboxGroup>
    `,
  })
  try {
    const group = wrapper.find('[role="group"]')
    expect(group.classes().some((c) => c.endsWith('--segment'))).toBe(true)
    expect(group.classes().some((c) => c.endsWith('--variant-enclosed'))).toBe(true)
    expect(group.classes().some((c) => c.endsWith('--size-sm'))).toBe(true)

    const items = wrapper.findAll('label')
    expect(items[0].classes().some((c) => c.endsWith('--checked'))).toBe(true)
    expect(items[0].classes().some((c) => c.endsWith('--status-warning'))).toBe(true)
    expect(items[0].find('[class$="__button-label"]').text()).toBe('日')
    expect(items[1].classes().some((c) => c.endsWith('--status-info'))).toBe(true)

    const secondInput = items[1].find('input')
    secondInput.element.checked = true
    await secondInput.trigger('change')
    await flushPromises()
    expect(values.at(-1)).toEqual(['day', 'week'])
  } finally {
    wrapper.unmount()
  }
})

test('RadioGroup and CheckboxGroup apply block modifier when block is true', () => {
  const radioWrapper = mount(RadioGroup, {
    props: {
      editMode: 'direct',
      variant: 'enclosed',
      block: true,
      options: ['day', 'week', 'month'],
      ariaLabel: '周期',
    },
  })
  const checkboxWrapper = mount(CheckboxGroup, {
    props: {
      editMode: 'direct',
      variant: 'capsule',
      block: true,
      options: ['day', 'week', 'month'],
      ariaLabel: '多选周期',
    },
  })
  try {
    expect(
      radioWrapper
        .find('[role="radiogroup"]')
        .classes()
        .some((c) => c.endsWith('--block')),
    ).toBe(true)
    expect(
      checkboxWrapper
        .find('[role="group"]')
        .classes()
        .some((c) => c.endsWith('--block')),
    ).toBe(true)
  } finally {
    radioWrapper.unmount()
    checkboxWrapper.unmount()
  }
})

test('Switch omits status modifier by default and applies semantic status modifier when set', () => {
  const plain = mount(Switch, { props: { editMode: 'direct', modelValue: true, ariaLabel: '默认开关' } })
  const semantic = mount(Switch, {
    props: { editMode: 'direct', modelValue: true, variant: 'tonal', status: 'tertiary', ariaLabel: '语义开关' },
  })
  try {
    expect(
      plain
        .find('button')
        .classes()
        .some((c) => c.includes('--status-')),
    ).toBe(false)
    expect(
      semantic
        .find('button')
        .classes()
        .some((c) => c.endsWith('--status-tertiary')),
    ).toBe(true)
    expect(
      semantic
        .find('button')
        .classes()
        .some((c) => c.endsWith('--variant-tonal')),
    ).toBe(true)
  } finally {
    plain.unmount()
    semantic.unmount()
  }
})

test('RadioGroup and CheckboxGroup render outline collapsed-border buttons with dual border layers', async () => {
  const radioWrapper = mount({
    components: { Radio, RadioGroup },
    template: `
      <RadioGroup edit-mode="direct" default-value="day" variant="outline" size="md" aria-label="线框单选">
        <Radio edit-mode="direct" value="day">按日</Radio>
        <Radio edit-mode="direct" value="week">按周</Radio>
        <Radio edit-mode="direct" value="year" disabled>按年</Radio>
      </RadioGroup>
    `,
  })
  const checkboxWrapper = mount({
    components: { Checkbox, CheckboxGroup },
    template: `
      <CheckboxGroup edit-mode="direct" :default-value="['day']" variant="outline" size="md" aria-label="线框多选">
        <Checkbox edit-mode="direct" value="day">按日</Checkbox>
        <Checkbox edit-mode="direct" value="week">按周</Checkbox>
      </CheckboxGroup>
    `,
  })
  try {
    const rGroup = radioWrapper.find('[role="radiogroup"]')
    expect(rGroup.classes().some((c) => c.endsWith('--variant-outline'))).toBe(true)
    expect(rGroup.classes().some((c) => c.endsWith('--segment'))).toBe(false)
    const rItems = radioWrapper.findAll('label')
    expect(rItems[0].classes().some((c) => c.endsWith('--variant-outline'))).toBe(true)
    expect(rItems[0].find('[class$="__border"]').exists()).toBe(true)
    expect(rItems[0].find('[class$="__border-state"]').exists()).toBe(true)

    const cGroup = checkboxWrapper.find('[role="group"]')
    expect(cGroup.classes().some((c) => c.endsWith('--variant-outline'))).toBe(true)
    expect(cGroup.classes().some((c) => c.endsWith('--segment'))).toBe(false)
    const cItems = checkboxWrapper.findAll('label')
    expect(cItems[0].classes().some((c) => c.endsWith('--variant-outline'))).toBe(true)
    expect(cItems[0].find('[class$="__border"]').exists()).toBe(true)
    expect(cItems[0].find('[class$="__border-state"]').exists()).toBe(true)
  } finally {
    radioWrapper.unmount()
    checkboxWrapper.unmount()
  }
})
