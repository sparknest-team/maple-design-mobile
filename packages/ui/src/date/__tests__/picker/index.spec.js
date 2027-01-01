import { createApp } from 'vue'
import { mount } from '@vue/test-utils'
import dayjs from 'dayjs'
import { afterEach, describe, expect, test, vi } from 'vitest'
import Date from '../..'
import { delay, mockConsole, mockScrollIntoView } from '../../../utils/test'
import VarDatePicker from '../../DatePicker.vue'

mockScrollIntoView()
afterEach(() => vi.useRealTimers())

const [currentYear, currentMonth] = dayjs().format('YYYY-MM').split('-')

test('datePicker plugin', () => {
  const app = createApp({}).use(Date)
  expect(app.component(VarDatePicker.name)).toBeTruthy()
})

describe('test datePicker style and type', () => {
  test('datePicker style and date', async () => {
    const template = `
    <mp-date-picker
      v-model="date"
      elevation
      title-color="purple"
      color="#7bb872"
      :show-current="false"
    />
  `
    const wrapper = mount({
      components: {
        [VarDatePicker.name]: VarDatePicker,
      },
      data() {
        return {
          date: '2021-04-08',
        }
      },
      template,
    })

    await delay(0)
    expect(wrapper.html()).toMatchSnapshot()

    wrapper.unmount()
  })

  test('datePicker style and month', async () => {
    const template = `
    <mp-date-picker
      v-model="date"
      type="month"
      min="2020-01"
      max="2022-12"
      elevation
      title-color="purple"
      color="#7bb872"
      :show-current="false"
    />
  `
    const wrapper = mount({
      components: {
        [VarDatePicker.name]: VarDatePicker,
      },
      data() {
        return {
          date: '2021-04',
        }
      },
      template,
    })

    await delay(0)
    expect(wrapper.html()).toMatchSnapshot()

    wrapper.unmount()
  })
})

test('datePicker style and type', async () => {
  // 固定系统时间，避免年份滚轮快照随当前年份漂移。
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new globalThis.Date(2026, 0, 2, 9))
  try {
    const template = `
      <mp-date-picker
        :type="type"
        v-model="date"
        min="2020-01-01"
        max="2022-12-31"
        elevation
        title-color="purple"
        color="#7bb872"
        :show-current="false"
      />
    `
    const wrapper = mount({
      components: {
        [VarDatePicker.name]: VarDatePicker,
      },
      data() {
        return {
          type: 'month',
          date: '2021-05',
        }
      },
      template,
    })

    await delay(0)
    expect(wrapper.html()).toMatchSnapshot()

    await wrapper.setData({ type: 'date', date: '2021-05-19' })
    await delay(200)
    expect(wrapper.html()).toMatchSnapshot()

    wrapper.unmount()
  } finally {
    vi.useRealTimers()
  }
})

test('datePicker disabledDate', () => {
  // 当前按钮也受禁用规则控制，固定为偶数日避免快照随运行日期漂移。
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new globalThis.Date(2026, 0, 2, 9))
  const wrapper = mount(VarDatePicker, {
    props: {
      disabledDate: (val) => val.getDate() % 2 === 0,
      modelValue: '2021-03-01',
    },
  })

  expect(wrapper.html()).toMatchSnapshot()
  wrapper.unmount()
  vi.useRealTimers()
})

test('datePicker dayStartOfWeek', async () => {
  const wrapper = mount(VarDatePicker, {
    props: {
      dayStartOfWeek: 3,
      modelValue: '2021-03-01',
    },
  })

  await delay(0)
  expect(wrapper.find('.mp-calendar-viewport__weekday').text()).toBe('三')

  wrapper.unmount()
})

test('datePicker omits the single summary even with hint text', async () => {
  const wrapper = mount(VarDatePicker, {
    props: {
      hint: '选择日期',
    },
  })

  await delay(100)
  expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)

  await wrapper.setProps({
    hint: '选择打卡日期',
  })
  await delay(100)
  expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)

  wrapper.unmount()
})

test('datePicker max and min', async () => {
  const wrapper = mount(VarDatePicker, {
    props: {
      max: '2021-04-08',
      min: '2021-04-08',
      modelValue: '2021-04-08',
      interactiveMode: 'page',
    },
  })

  await delay(0)
  expect(wrapper.find('.mp-date-picker-header__value').text()).toBe('2021-04')

  await wrapper.findAll('.mp-date-picker-header__arrow')[1].trigger('click')
  await delay(200)
  expect(wrapper.find('.mp-date-picker-header__value').text()).toBe('2021-04')

  await wrapper.get('.mp-calendar-grid__header-label').trigger('click')
  await delay(200)
  expect(wrapper.find('.mp-calendar-grid__header-popover').exists()).toBe(true)

  wrapper.unmount()
})

test('datePicker v-model', async () => {
  const template = `<mp-date-picker :type="type" v-model="date" interactive-mode="page" />`

  const wrapper = mount({
    components: {
      [VarDatePicker.name]: VarDatePicker,
    },
    data() {
      return {
        type: 'month',
        date: '2021-05',
      }
    },
    template,
  })

  await delay(0)
  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', ['2020', '01'])
  await delay(50)
  expect(wrapper.vm.date).toBe('2020-01')

  await wrapper.setData({ type: 'date', date: '2021-05-19' })
  await wrapper.findAll('.mp-date-picker-header__arrow')[1].trigger('click')
  await delay(200)
  await wrapper.find('.mp-calendar-grid__cell--in-view').trigger('click')
  expect(wrapper.vm.date).toBe('2021-04-01')

  wrapper.unmount()
})

test('datePicker multiple', async () => {
  const template = `<mp-date-picker multiple v-model="date" :type="type"/>`

  const wrapper = mount({
    components: {
      [VarDatePicker.name]: VarDatePicker,
    },
    data() {
      return {
        type: 'date',
        date: ['2021-05-19'],
      }
    },
    template,
  })

  await delay(0)
  const elements = wrapper.findAll('[data-month="2021-05"] button[data-temporal-cell]').slice(0, 3)
  await elements[0].trigger('click')
  await elements[1].trigger('click')
  await elements[2].trigger('click')

  expect(wrapper.vm.date).toEqual(['2021-05-19', '2021-05-01', '2021-05-02', '2021-05-03'])

  await elements[0].trigger('click')
  expect(wrapper.vm.date).toEqual(['2021-05-19', '2021-05-02', '2021-05-03'])

  await wrapper.setData({ type: 'month', date: ['2021-05'] })
  await delay(0)

  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', ['2021', '01'])
  await delay(0)
  expect(wrapper.vm.date).toEqual(['2021-05', '2021-01'])

  await wrapper.setData({ type: 'year', date: ['2021'] })
  await delay(0)

  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', ['2020'])
  await delay(0)
  expect(wrapper.vm.date).toEqual(['2021', '2020'])
  await delay(50)

  wrapper.unmount()
})

test('datePicker range', async () => {
  const fn = vi.fn()
  const { mockRestore } = mockConsole('error', fn)

  const template = `<mp-date-picker range :type="type" v-model="date" />`

  const wrapper = mount({
    components: {
      [VarDatePicker.name]: VarDatePicker,
    },
    data() {
      return {
        date: ['2021-05-19', '2021-05-18'],
        type: 'date',
      }
    },
    template,
  })

  await delay(0)
  const elements = wrapper.findAll('[data-month="2021-05"] button[data-temporal-cell]').slice(0, 3)
  await elements[0].trigger('click')
  await elements[2].trigger('click')

  expect(wrapper.vm.date).toEqual(['2021-05-01', '2021-05-03'])

  await wrapper.setData({ type: 'month', date: null })
  await wrapper.setData({ type: 'month', date: ['2021-05', '2021-06'] })
  await delay(0)

  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', ['2021', '01', '2021', '06'])
  await delay(0)
  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', ['2021', '01', '2021', '03'])
  await delay(0)
  expect(wrapper.vm.date).toEqual(['2021-01', '2021-03'])
  expect(wrapper.vm.date).toHaveLength(2)

  await wrapper.setData({ type: 'year', date: [currentYear, `${+currentYear + 2}`] })
  await delay(0)

  const startY = `${currentYear.slice(0, 3)}0`
  const endY = `${currentYear.slice(0, 3)}1`
  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', [startY, `${+currentYear + 2}`])
  await delay(0)
  wrapper.findComponent({ name: 'MpPicker' }).vm.$emit('change', [startY, endY])
  await delay(0)
  expect(wrapper.vm.date).toEqual([startY, endY])
  await delay(50)

  mockRestore()
  wrapper.unmount()
})

test('datePicker readonly', async () => {
  const template = `<mp-date-picker v-model="date" readonly :type="type" />`

  const wrapper = mount({
    components: {
      [VarDatePicker.name]: VarDatePicker,
    },
    data() {
      return {
        type: 'month',
        date: '2021-05',
      }
    },
    template,
  })

  await delay(0)
  expect(wrapper.findComponent({ name: 'MpPicker' }).props('disabled')).toBe(true)
  await wrapper.find('.mp-picker__option').trigger('click')
  await delay(50)
  expect(wrapper.vm.date).toBe('2021-05')

  await wrapper.setData({ type: 'date', date: '2021-05-19' })
  await wrapper.find('[data-month="2021-05"] button[data-temporal-cell]').trigger('click')
  await delay(200)
  expect(wrapper.vm.date).toBe('2021-05-19')

  wrapper.unmount()
})

test('datePicker touchable', async () => {
  const wrapper = mount({
    components: {
      [VarDatePicker.name]: VarDatePicker,
    },
    data() {
      return {
        date: '2021-04-08',
        type: 'date',
      }
    },
    template: `<mp-date-picker v-model="date" :type="type" interactive-mode="page" />`,
  })

  const gridEl = wrapper.find('.mp-calendar-grid')
  const headerEl = wrapper.find('.mp-date-picker-header__value')
  const swipe = async (dx, dy) => {
    await gridEl.trigger('touchstart', { touches: [{ clientX: 0, clientY: 0 }] })
    await gridEl.trigger('touchend', { touches: [], changedTouches: [{ clientX: dx, clientY: dy }] })
  }

  await swipe(0, 100)
  expect(headerEl.text()).toBe('2021-04')

  await swipe(100, 0)
  await delay(300)
  expect(headerEl.text()).toBe('2021-03')

  wrapper.unmount()
})

test('datePicker value legal', async () => {
  const fn = vi.fn()
  const { mockRestore } = mockConsole('error', fn)
  const template = `<mp-date-picker v-model="date" :multiple="multiple" />`

  const wrapper = mount({
    components: {
      [VarDatePicker.name]: VarDatePicker,
    },
    data() {
      return {
        date: '2021-05-01',
        multiple: true,
      }
    },
    template,
  })

  await delay(0)
  await wrapper.setData({ multiple: false, date: [] })
  await delay(0)
  await wrapper.setData({ multiple: false, date: 'Invalid Date' })
  expect(wrapper.emitted('update:modelValue')).toBeUndefined()

  mockRestore()
  wrapper.unmount()
})

test('datePicker does not restore a single summary when titleColor changes', async () => {
  const wrapper = mount(VarDatePicker, {
    props: {
      titleColor: 'red',
    },
  })

  await delay(100)
  expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)

  await wrapper.setProps({
    titleColor: 'green',
  })
  await delay(100)
  expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)

  wrapper.unmount()
})

test('datePicker rerender date panel when max or min changes', async () => {
  const wrapper = mount({
    components: {
      [VarDatePicker.name]: VarDatePicker,
    },
    data() {
      return {
        date: '2020-12-23',
        max: '2020-12-24',
        min: '2020-12-22',
      }
    },
    template: `<mp-date-picker v-model="date" :min="min" :max="max" />`,
  })

  await delay(100)
  expect(wrapper.html()).toMatchSnapshot()

  await wrapper.setData({
    min: '2020-01-05',
    date: '2020-01-06',
    max: '2020-01-07',
  })
  expect(wrapper.html()).toMatchSnapshot()

  wrapper.unmount()
})

test('datePicker show-time calendarPicker', async () => {
  const wrapper = mount(VarDatePicker, {
    props: {
      modelValue: '2025-01-15 10:29',
      showTime: true,
      timeFields: ['hour', 'minute'],
      format: 'YYYY-MM-DD HH:mm',
      valueFormat: 'YYYY-MM-DD HH:mm',
    },
  })

  await delay(0)

  expect(wrapper.find('.mp-date-picker__body').isVisible()).toBe(true)
  expect(wrapper.find('.mp-date-picker__floating-time').exists()).toBeTruthy()
  expect(wrapper.get('.mp-date-panel__time-toggle').attributes('aria-expanded')).toBe('false')
  await wrapper.get('.mp-date-panel__time-toggle').trigger('click')
  expect(wrapper.get('.mp-date-panel__time-toggle').attributes('aria-expanded')).toBe('true')
  expect(wrapper.find('.mp-picker').exists()).toBeTruthy()
  expect(wrapper.findAll('.mp-date-picker__column-label').length).toBe(2)
  expect(wrapper.find('.mp-time-picker').exists()).toBeFalsy()

  wrapper.unmount()
})

test('datePicker show-time picker', async () => {
  const wrapper = mount(VarDatePicker, {
    props: {
      modelValue: '2025-01-15 10:29',
      showTime: true,
      timeFields: ['hour', 'minute'],
      format: 'YYYY-MM-DD HH:mm',
      valueFormat: 'YYYY-MM-DD HH:mm',
      interactiveMode: 'picker',
    },
  })

  await delay(0)

  expect(wrapper.find('.mp-date-picker__summary').exists()).toBe(false)
  const viewButtons = wrapper.findAll('.mp-date-wheel__views button')
  expect(viewButtons).toHaveLength(2)
  expect(viewButtons[0].text()).toContain('2025-01-15')
  expect(viewButtons[1].text()).toContain('10:29')
  expect(wrapper.find('.mp-picker').exists()).toBeTruthy()
  expect(wrapper.findAll('.mp-date-picker__column-label').length).toBe(3)
  await viewButtons[1].trigger('click')
  expect(wrapper.findAll('.mp-date-picker__column-label').length).toBe(2)
  expect(wrapper.find('.mp-date-picker__view-tabs').exists()).toBeFalsy()

  wrapper.unmount()
})
