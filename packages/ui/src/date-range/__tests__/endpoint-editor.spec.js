import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import Picker from '../../picker/Picker.vue'
import DateRangePicker from '../DateRangePicker.vue'
import DateRange from '../index'

const initial = ['2026-10-20 09:45:17', '2026-10-25 18:00:23']
const summary = (wrapper, index) => wrapper.findAll('.mp-date-panel__endpoint-tab')[index]
const timeToggle = (wrapper) => wrapper.get('.mp-date-panel__time-toggle')
const picker = (wrapper, selector) => wrapper.get(selector).getComponent(Picker)
const chooseDay = (wrapper, day) =>
  wrapper.get(`button[aria-label="2026-10-${String(day).padStart(2, '0')}"]`).trigger('click')

it('uses the calendar by default and switches the endpoint without selecting a value', async () => {
  expect(DateRange.props.interactiveMode.default).toBe('scroll')
  expect(DateRange.props).not.toHaveProperty('panelType')
  const wrapper = mount(DateRangePicker, {
    props: { rangeGrouping: 'endpoint', modelValue: ['2026-10-20', '2026-10-25'] },
  })
  try {
    expect(wrapper.find('.mp-date-range-picker__floating-time').exists()).toBe(false)
    expect(wrapper.find('.mp-date-range-picker__view-toggle').exists()).toBe(false)
    await summary(wrapper, 1).trigger('click')
    expect(summary(wrapper, 1).attributes('aria-pressed')).toBe('true')
    expect(wrapper.find('.mp-date-range-picker__current').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await chooseDay(wrapper, 26)
    expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(['2026-10-20', '2026-10-26'])
  } finally {
    wrapper.unmount()
  }
})

it('shows 1-row floating time wheel simultaneously with calendar without rounding the model on opening', async () => {
  const wrapper = mount(DateRangePicker, { props: { rangeGrouping: 'endpoint', modelValue: initial, showTime: true } })
  try {
    expect(wrapper.find('.mp-calendar-viewport').exists()).toBe(true)
    const floating = picker(wrapper, '.mp-date-range-picker__floating-time')
    expect(floating.props('optionCount')).toBe(1)
    expect(floating.props('columns')).toHaveLength(3)
    expect(floating.props('modelValue')).toEqual(['09', '45', '17'])
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await summary(wrapper, 1).trigger('click')
    expect(picker(wrapper, '.mp-date-range-picker__floating-time').props('modelValue')).toEqual(['18', '00', '23'])
    picker(wrapper, '.mp-date-range-picker__floating-time').vm.$emit('change', ['10', '30', '00'])
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual([initial[0], '2026-10-25 10:30:00'])
  } finally {
    wrapper.unmount()
  }
})

for (const useSeconds of [false, true]) {
  it(`toggles the collapsible floating time picker for the selected endpoint (seconds=${useSeconds})`, async () => {
    const value = useSeconds ? initial : initial.map((part) => part.slice(0, 16))
    const wrapper = mount(DateRangePicker, {
      props: {
        rangeGrouping: 'endpoint',
        modelValue: value,
        showTime: true,
        timeFields: useSeconds ? ['hour', 'minute', 'second'] : ['hour', 'minute'],
        format: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
        valueFormat: useSeconds ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD HH:mm',
      },
    })
    try {
      const floating = () => picker(wrapper, '.mp-date-range-picker__floating-time')
      expect(timeToggle(wrapper).attributes('aria-expanded')).toBe('false')
      expect(floating().props('optionCount')).toBe(1)
      await timeToggle(wrapper).trigger('click')
      expect(timeToggle(wrapper).attributes('aria-expanded')).toBe('true')
      expect(floating().props('optionCount')).toBe(6)
      expect(floating().props('columns')).toHaveLength(useSeconds ? 3 : 2)
      await summary(wrapper, 1).trigger('click')
      expect(summary(wrapper, 1).attributes('aria-pressed')).toBe('true')
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      floating().vm.$emit('change', useSeconds ? ['19', '15', '12'] : ['19', '15'])
      await wrapper.vm.$nextTick()
      expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual([
        value[0],
        `2026-10-25 19:15${useSeconds ? ':12' : ''}`,
      ])
      await timeToggle(wrapper).trigger('click')
      expect(timeToggle(wrapper).attributes('aria-expanded')).toBe('false')
      expect(floating().props('optionCount')).toBe(1)
      expect(wrapper.get('.mp-calendar-viewport').isVisible()).toBe(true)
    } finally {
      wrapper.unmount()
    }
  })
}

it('applies endpoint time rules to floating time wheel and keeps a locked endpoint unchanged', async () => {
  const wrapper = mount(DateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: initial,
      showTime: true,

      disabled: [true, false],
      disabledTime: (_date, side) => ({
        disabledHours: () => (side === 'end' ? [10] : [11]),
        disabledMinutes: () => [30],
      }),
    },
  })
  try {
    await summary(wrapper, 0).trigger('click')
    expect(summary(wrapper, 1).attributes('aria-pressed')).toBe('true')
    const floating = picker(wrapper, '.mp-date-range-picker__floating-time')
    const hours = floating.props('columns')[0].map((option) => option.value)
    const minutes = floating.props('columns')[1].map((option) => option.value)
    expect(hours).not.toContain('10')
    expect(minutes).not.toContain('30')
    floating.vm.$emit('change', ['12', '00', '00'])
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual([initial[0], '2026-10-25 12:00:00'])
  } finally {
    wrapper.unmount()
  }
})

it('keeps an incomplete date range as a draft until the other endpoint is chosen', async () => {
  const wrapper = mount(DateRangePicker, {
    props: { rangeGrouping: 'endpoint', modelValue: [], pickerValue: ['2026-10-01', '2026-11-01'] },
  })
  try {
    await chooseDay(wrapper, 20)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('select').at(-1)[0].filter(Boolean)).toEqual(['2026-10-20'])
    await summary(wrapper, 1).trigger('click')
    await chooseDay(wrapper, 25)
    expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(['2026-10-20', '2026-10-25'])
  } finally {
    wrapper.unmount()
  }
})

for (const [type, value, parts, expected] of [
  ['year', ['2026', '2028'], ['2029'], ['2026', '2029']],
  ['month', ['2026-10', '2026-12'], ['2027', '01'], ['2026-10', '2027-01']],
  ['date', ['2026-10-20', '2026-10-25'], ['2026', '10', '26'], ['2026-10-20', '2026-10-26']],
]) {
  it(`keeps the selected ${type} endpoint connected to the column picker`, async () => {
    const wrapper = mount(DateRangePicker, {
      props: { rangeGrouping: 'endpoint', type, modelValue: value, interactiveMode: 'picker' },
    })
    try {
      await summary(wrapper, 1).trigger('click')
      const wheel = picker(wrapper, '.mp-date-range-picker__date-main')
      expect(wheel.props('columns')).toHaveLength(parts.length)
      wheel.vm.$emit('change', parts)
      await wrapper.vm.$nextTick()
      expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(expected)
    } finally {
      wrapper.unmount()
    }
  })
}

it('returns to the calendar when time support is disabled while editing time', async () => {
  const wrapper = mount(DateRangePicker, { props: { rangeGrouping: 'endpoint', modelValue: initial, showTime: true } })
  try {
    await timeToggle(wrapper).trigger('click')
    expect(timeToggle(wrapper).attributes('aria-expanded')).toBe('true')
    await wrapper.setProps({ showTime: false, modelValue: initial.map((value) => value.slice(0, 10)) })
    expect(wrapper.get('.mp-calendar-viewport').isVisible()).toBe(true)
    expect(wrapper.find('.mp-date-range-picker__view-toggle').exists()).toBe(false)
    expect(wrapper.find('.mp-date-range-picker__floating-time').exists()).toBe(false)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})

it('switches between date and time columns in pure wheel mode without committing before confirmation', async () => {
  const wrapper = mount(DateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      interactiveMode: 'picker',
      showTime: true,
      disableConfirm: false,
      modelValue: ['2026-12-02 23:03:00', '2026-12-03 09:00:00'],
    },
  })
  try {
    expect(wrapper.find('.mp-date-range-picker__floating-time').exists()).toBe(false)
    const views = () => wrapper.findAll('.mp-date-wheel__views button')
    expect(views().map((btn) => btn.text())).toEqual(['2026-12-02', '23:03:00'])
    expect(views()[0].attributes('aria-pressed')).toBe('true')
    await views()[1].trigger('click')
    expect(views()[1].attributes('aria-pressed')).toBe('true')
    expect(wrapper.emitted('select')).toBeUndefined()
    picker(wrapper, '.mp-date-range-picker__date-main').vm.$emit('change', ['23', '00', '00'])
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('select').at(-1)[0]).toEqual(['2026-12-02 23:00:00', '2026-12-03 09:00:00'])
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  } finally {
    wrapper.unmount()
  }
})
