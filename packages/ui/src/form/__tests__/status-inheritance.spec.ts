import { h, reactive } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import { semanticStatuses } from '../../_utils/constant'
import AutoComplete from '../../auto-complete'
import Cascader from '../../cascader'
import Checkbox, { CheckboxGroup } from '../../checkbox'
import DateField from '../../date'
import DateRange from '../../date-range'
import FieldDecorator from '../../field-decorator'
import Input, { InputGroup } from '../../input'
import InputNumber from '../../input-number'
import InputTag from '../../input-tag'
import Mention from '../../mention'
import PeopleSelect from '../../people-select'
import Radio, { RadioGroup } from '../../radio'
import Rate from '../../rate'
import Search from '../../search'
import Select from '../../select'
import Signature from '../../signature'
import Slider from '../../slider'
import Switch from '../../switch'
import Textarea from '../../textarea'
import Time from '../../time'
import TimeRange from '../../time-range'
import Upload from '../../upload'
import VerificationCode from '../../verification-code'
import Form from '../Form.vue'
import FormItem from '../FormItem.vue'
import { props as formItemProps } from '../item-props'
import { props as formProps } from '../props'

test('Form and FormItem omit theme status props while FormItem validateStatus propagates across all mobile form controls', async () => {
  expect('status' in formProps).toBe(false)
  expect('status' in formItemProps).toBe(false)

  const wrapper = mount(Form, {
    props: { editMode: 'direct' },
    slots: {
      default: () => [
        h(FormItem, { label: 'Input', validateStatus: 'warning' }, () => h(Input)),
        h(FormItem, { label: 'Textarea', validateStatus: 'warning' }, () => h(Textarea)),
        h(FormItem, { label: 'InputNumber', validateStatus: 'warning' }, () => h(InputNumber)),
        h(FormItem, { label: 'InputTag', validateStatus: 'warning' }, () => h(InputTag)),
        h(FormItem, { label: 'Mention', validateStatus: 'warning' }, () => h(Mention)),
        h(FormItem, { label: 'Search', validateStatus: 'warning' }, () => h(Search)),
        h(FormItem, { label: 'AutoComplete', validateStatus: 'warning' }, () => h(AutoComplete)),
        h(FormItem, { label: 'Select', validateStatus: 'warning' }, () => h(Select)),
        h(FormItem, { label: 'Cascader', validateStatus: 'warning' }, () => h(Cascader)),
        h(FormItem, { label: 'PeopleSelect', validateStatus: 'warning' }, () => h(PeopleSelect)),
        h(FormItem, { label: 'Date', validateStatus: 'warning' }, () => h(DateField)),
        h(FormItem, { label: 'DateRange', validateStatus: 'warning' }, () => h(DateRange)),
        h(FormItem, { label: 'Time', validateStatus: 'warning' }, () => h(Time)),
        h(FormItem, { label: 'TimeRange', validateStatus: 'warning' }, () => h(TimeRange)),
        h(FormItem, { label: 'RadioGroup', validateStatus: 'warning' }, () =>
          h(RadioGroup, { options: [{ label: 'A', value: 'a' }] }),
        ),
        h(FormItem, { label: 'CheckboxGroup', validateStatus: 'warning' }, () =>
          h(CheckboxGroup, { options: [{ label: 'A', value: 'a' }] }),
        ),
        h(FormItem, { label: 'Switch', validateStatus: 'warning' }, () => h(Switch)),
        h(FormItem, { label: 'VerificationCode', validateStatus: 'warning' }, () => h(VerificationCode, { length: 4 })),
        h(FormItem, { label: 'Slider', validateStatus: 'warning' }, () => h(Slider)),
        h(FormItem, { label: 'Rate', validateStatus: 'warning' }, () => h(Rate)),
        h(FormItem, { label: 'Upload', validateStatus: 'warning' }, () => h(Upload)),
        h(FormItem, { label: 'Signature', validateStatus: 'warning' }, () => h(Signature)),
      ],
    },
  })
  try {
    await flushPromises()
    expect(wrapper.findAll('.mp-field-decorator--status-warning').length).toBeGreaterThanOrEqual(14)
    expect(wrapper.find('.mp-radio--status-warning').exists()).toBe(true)
    expect(wrapper.find('.mp-checkbox--status-warning').exists()).toBe(true)
    expect(wrapper.find('.mp-switch--status-warning').exists()).toBe(true)
    expect(wrapper.find('.mp-verification-code--status-warning').exists()).toBe(true)
    expect(wrapper.find('.mp-slider--status-warning').exists()).toBe(true)
    expect(wrapper.find('.mp-rate--status-warning').exists()).toBe(true)
    expect(wrapper.find('.mp-upload--status-warning').exists()).toBe(true)
    expect(wrapper.find('.mp-signature--status-warning').exists()).toBe(true)
  } finally {
    wrapper.unmount()
  }
})

test('status precedence follows Control > Group > FormItem(validateStatus) and updates dynamically on validation', async () => {
  const model = reactive({ username: '' })
  const wrapper = mount(Form, {
    props: { model, editMode: 'direct' },
    slots: {
      default: () => [
        h(FormItem, { field: 'username', label: 'Username', required: true }, () => h(Input)),
        h(FormItem, { label: 'ValidationWarning', validateStatus: 'warning' }, () => [
          h(Input),
          h(Input, { status: 'info' }),
          h(Input, { status: 'default' }),
        ]),
        h(FormItem, { label: 'InputGroupOverride', validateStatus: 'warning' }, () =>
          h(InputGroup, { status: 'tertiary' }, () => [h(Input), h(Input, { status: 'danger' })]),
        ),
        h(FormItem, { label: 'ValidationSuccess', validateStatus: 'success' }, () => h(Input)),
        h(FormItem, { label: 'ValidationError', validateStatus: 'danger' }, () => [
          h(Input),
          h(Radio, { value: 'a' }, () => 'A'),
          h(Checkbox, { value: 'a' }, () => 'A'),
        ]),
      ],
    },
  })
  try {
    await flushPromises()
    const inputs = wrapper.findAllComponents(Input)
    expect(inputs[0].find('.mp-field-decorator--status-danger').exists()).toBe(false)
    expect(inputs[0].find('.mp-field-decorator--status-success').exists()).toBe(false)

    await wrapper.vm.validate()
    await flushPromises()
    expect(inputs[0].find('.mp-field-decorator--status-danger').exists()).toBe(true)

    model.username = 'Lin'
    await wrapper.vm.validate()
    await flushPromises()
    expect(inputs[0].find('.mp-field-decorator--status-danger').exists()).toBe(false)
    expect(inputs[0].find('.mp-field-decorator--status-success').exists()).toBe(false)

    wrapper.vm.clearValidate('username')
    await flushPromises()
    expect(inputs[0].find('.mp-field-decorator--status-success').exists()).toBe(false)

    expect(inputs[1].find('.mp-field-decorator--status-warning').exists()).toBe(true)
    expect(inputs[1].get('input').attributes('aria-invalid')).toBeUndefined()
    expect(inputs[2].find('.mp-field-decorator--status-info').exists()).toBe(true)
    expect(inputs[3].find('.mp-field-decorator--status-default').exists()).toBe(true)
    expect(inputs[4].find('.mp-field-decorator--status-tertiary').exists()).toBe(true)
    expect(inputs[5].find('.mp-field-decorator--status-danger').exists()).toBe(true)
    expect(inputs[6].find('.mp-field-decorator--status-success').exists()).toBe(true)
    expect(inputs[7].find('.mp-field-decorator--status-danger').exists()).toBe(true)
    expect(inputs[7].get('input').attributes('aria-invalid')).toBe('true')
    expect(wrapper.find('.mp-radio--status-danger').exists()).toBe(true)
    expect(wrapper.find('.mp-checkbox--status-danger').exists()).toBe(true)
  } finally {
    wrapper.unmount()
  }
})

test('FieldDecorator omits status modifier when unset and applies all SemanticStatus modifiers', () => {
  const plain = mount(FieldDecorator)
  expect(plain.classes().some((cls) => cls.includes('--status-'))).toBe(false)
  plain.unmount()

  for (const status of semanticStatuses) {
    const decorated = mount(FieldDecorator, { props: { status } })
    expect(decorated.classes()).toContain(`mp-field-decorator--status-${status}`)
    decorated.unmount()
  }
})

test('propagation matrix: auto-pass blocks outer status without green border, setFields success applies green border, validating clears border without triggering control loading', async () => {
  let resolveAsync: ((result: boolean) => void) | undefined
  const model = reactive({
    req: '',
    explicitField: '',
    asyncField: '',
    nestedReq: 'ok',
    nestedAsync: '',
  })
  const outerStatus = reactive<{ value?: 'warning' | 'danger' }>({ value: 'warning' })
  const wrapper = mount(Form, {
    props: { model, editMode: 'direct' },
    slots: {
      default: () => [
        h(FormItem, { field: 'req', label: 'Required', required: true, feedback: true }, () => h(Input)),
        h(FormItem, { field: 'explicitField', label: 'Explicit', feedback: true }, () => h(Input)),
        h(
          FormItem,
          {
            field: 'asyncField',
            label: 'Async',
            feedback: true,
            rules: [
              () =>
                new Promise<boolean>((resolve) => {
                  resolveAsync = resolve
                }),
            ],
          },
          () => [h(Select), h(Cascader)],
        ),
        h(FormItem, { validateStatus: outerStatus.value, label: 'Outer' }, () => [
          h(FormItem, { field: 'nestedReq', noStyle: true, required: true, feedback: true }, () => h(Input)),
          h(FormItem, { field: 'nestedAsync', noStyle: true, validateStatus: 'validating', feedback: true }, () =>
            h(Input),
          ),
        ]),
      ],
    },
  })
  try {
    await flushPromises()
    const items = wrapper.findAllComponents(FormItem)
    const reqInput = items[0]
    const explicitInput = items[1]
    const asyncItem = items[2]
    const nestedReqItem = items[4]
    const nestedAsyncItem = items[5]

    // Initially nestedReq inherits outer warning before validation, nestedAsync blocks it due to validating.
    expect(nestedReqItem.find('.mp-field-decorator--status-warning').exists()).toBe(true)
    expect(nestedAsyncItem.find('.mp-field-decorator--status-warning').exists()).toBe(false)
    expect(nestedAsyncItem.find('.mp-input-feedback--validating').exists()).toBe(true)

    // 1. Auto-pass on required field + nested required field: feedback is success, border stays neutral (blocks outer warning)
    model.req = 'filled'
    await wrapper.vm.validateField(['req', 'nestedReq'])
    await flushPromises()
    expect(reqInput.find('.mp-field-decorator--status-success').exists()).toBe(false)
    expect(reqInput.find('.mp-input-feedback--success').exists()).toBe(true)
    expect(nestedReqItem.find('.mp-field-decorator--status-warning').exists()).toBe(false)
    expect(nestedReqItem.find('.mp-field-decorator--status-success').exists()).toBe(false)
    expect(nestedReqItem.find('.mp-input-feedback--success').exists()).toBe(true)

    // Clearing validation restores inheriting outer warning on nestedReq
    wrapper.vm.clearValidate('nestedReq')
    await flushPromises()
    expect(nestedReqItem.find('.mp-field-decorator--status-warning').exists()).toBe(true)

    // 2. Explicit setFields({ status: 'success' }) applies --status-success + success feedback
    wrapper.vm.setFields({ explicitField: { status: 'success' } })
    await flushPromises()
    expect(explicitInput.find('.mp-field-decorator--status-success').exists()).toBe(true)
    expect(explicitInput.find('.mp-input-feedback--success').exists()).toBe(true)

    // 3. Pending async validation clears prior danger border, hides stale error, and does not trigger Select/Cascader loading
    wrapper.vm.setFields({ asyncField: { status: 'danger', message: 'Stale error' } })
    await flushPromises()
    expect(asyncItem.findAll('.mp-field-decorator--status-danger').length).toBe(2)
    expect(asyncItem.text()).toContain('Stale error')

    const pendingPromise = wrapper.vm.validateField('asyncField')
    await flushPromises()
    expect(asyncItem.find('.mp-field-decorator--status-danger').exists()).toBe(false)
    expect(asyncItem.text()).not.toContain('Stale error')
    expect(asyncItem.findAll('.mp-input-feedback--validating').length).toBe(2)
    for (const combobox of asyncItem.findAll('[role="combobox"]')) {
      expect(combobox.attributes('aria-busy')).toBeUndefined()
    }
    expect(asyncItem.find('.mp-field-decorator__loading').exists()).toBe(false)

    resolveAsync?.(true)
    await pendingPromise
    await flushPromises()
    expect(asyncItem.findAll('.mp-input-feedback--success').length).toBe(2)
    expect(asyncItem.find('.mp-field-decorator--status-success').exists()).toBe(false)
  } finally {
    wrapper.unmount()
  }
})

test('validateStatus danger propagates aria-invalid and status=default on control overrides it', async () => {
  const wrapper = mount(Form, {
    props: { editMode: 'direct' },
    slots: {
      default: () =>
        h(FormItem, { label: 'Override', validateStatus: 'danger' }, () => [
          h(Input),
          h(Input, { status: 'default' }),
          h(Select),
          h(Select, { status: 'default' }),
        ]),
    },
  })
  try {
    await flushPromises()
    const inputs = wrapper.findAllComponents(Input)
    expect(inputs[0].find('.mp-field-decorator--status-danger').exists()).toBe(true)
    expect(inputs[0].get('input').attributes('aria-invalid')).toBe('true')
    expect(inputs[1].find('.mp-field-decorator--status-default').exists()).toBe(true)
    expect(inputs[1].find('.mp-field-decorator--status-danger').exists()).toBe(false)
    expect(inputs[1].get('input').attributes('aria-invalid')).toBeUndefined()

    const selects = wrapper.findAllComponents(Select)
    expect(selects[0].find('.mp-field-decorator--status-danger').exists()).toBe(true)
    expect(selects[0].get('[role="combobox"]').attributes('aria-invalid')).toBe('true')
    expect(selects[1].find('.mp-field-decorator--status-default').exists()).toBe(true)
    expect(selects[1].find('.mp-field-decorator--status-danger').exists()).toBe(false)
    expect(selects[1].get('[role="combobox"]').attributes('aria-invalid')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})

test('InputFeedback renders across Input, Textarea, InputNumber, InputTag, Select, Cascader, Date, DateRange, Time and TimeRange when feedback=true', async () => {
  const wrapper = mount(Form, {
    props: { editMode: 'direct' },
    slots: {
      default: () => [
        h(FormItem, { label: 'Input', feedback: true, validateStatus: 'success' }, () => h(Input)),
        h(FormItem, { label: 'Textarea', feedback: true, validateStatus: 'danger' }, () => h(Textarea)),
        h(FormItem, { label: 'InputNumber', feedback: true, validateStatus: 'warning' }, () => h(InputNumber)),
        h(FormItem, { label: 'InputTag', feedback: true, validateStatus: 'validating' }, () => h(InputTag)),
        h(FormItem, { label: 'Select', feedback: true, validateStatus: 'success' }, () =>
          h(Select, null, { suffix: () => h('span', { class: 'custom-select-suffix' }, 'unit') }),
        ),
        h(FormItem, { label: 'Cascader', feedback: true, validateStatus: 'danger' }, () => h(Cascader)),
        h(FormItem, { label: 'Date', feedback: true, validateStatus: 'warning' }, () => h(DateField)),
        h(FormItem, { label: 'DateRange', feedback: true, validateStatus: 'validating' }, () => h(DateRange)),
        h(FormItem, { label: 'Time', feedback: true, validateStatus: 'success' }, () => h(Time)),
        h(FormItem, { label: 'TimeRange', feedback: true, validateStatus: 'danger' }, () => h(TimeRange)),
      ],
    },
  })
  try {
    await flushPromises()
    const items = wrapper.findAllComponents(FormItem)
    expect(items[0].findComponent(Input).find('.mp-input-feedback--success').exists()).toBe(true)
    expect(items[1].findComponent(Textarea).find('.mp-input-feedback--danger').exists()).toBe(true)
    expect(items[2].findComponent(InputNumber).find('.mp-input-feedback--warning').exists()).toBe(true)
    expect(items[3].findComponent(InputTag).find('.mp-input-feedback--validating').exists()).toBe(true)
    const selectItem = items[4].findComponent(Select)
    expect(selectItem.find('.custom-select-suffix').exists()).toBe(true)
    expect(selectItem.find('.mp-input-feedback--success').exists()).toBe(true)
    expect(items[5].findComponent(Cascader).find('.mp-input-feedback--danger').exists()).toBe(true)
    expect(items[6].findComponent(DateField).find('.mp-input-feedback--warning').exists()).toBe(true)
    expect(items[7].findComponent(DateRange).find('.mp-input-feedback--validating').exists()).toBe(true)
    expect(items[8].findComponent(Time).find('.mp-input-feedback--success').exists()).toBe(true)
    expect(items[9].findComponent(TimeRange).find('.mp-input-feedback--danger').exists()).toBe(true)
  } finally {
    wrapper.unmount()
  }
})
