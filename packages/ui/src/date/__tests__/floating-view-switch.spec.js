import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DateRangePicker from '../../date-range/DateRangePicker.vue'
import Picker from '../../picker/Picker.vue'
import DatePicker from '../DatePicker.vue'

for (const interactiveMode of ['scroll', 'picker']) {
  it(`edits ${interactiveMode} time and date simultaneously while preserving the other datetime part`, async () => {
    const wrapper = mount(DatePicker, {
      props: {
        interactiveMode,
        showTime: true,
        timeFields: ['hour', 'minute'],
        format: 'YYYY-MM-DD HH:mm',
        valueFormat: 'YYYY-MM-DD HH:mm',
        modelValue: '2026-10-20 09:30',
      },
    })
    try {
      if (interactiveMode === 'picker') {
        const picker = () => wrapper.getComponent(Picker)
        expect(picker().props('columns')).toHaveLength(3)
        await wrapper.findAll('.mp-date-wheel__views button')[1].trigger('click')
        expect(picker().props('columns')).toHaveLength(2)
        picker().vm.$emit('change', ['10', '45'])
        await wrapper.vm.$nextTick()
        expect(wrapper.emitted('update:modelValue').at(-1)[0]).toBe('2026-10-20 10:45')
        await wrapper.setProps({ modelValue: '2026-10-20 10:45' })
        await wrapper.findAll('.mp-date-wheel__views button')[0].trigger('click')
        expect(picker().props('columns')).toHaveLength(3)
        picker().vm.$emit('change', ['2026', '10', '21'])
      } else {
        const picker = wrapper.get('.mp-date-picker__floating-time').getComponent(Picker)
        expect(picker.props('columns')).toHaveLength(2)
        picker.vm.$emit('change', ['10', '45'])
        await wrapper.vm.$nextTick()
        expect(wrapper.emitted('update:modelValue').at(-1)[0]).toBe('2026-10-20 10:45')
        await wrapper.setProps({ modelValue: '2026-10-20 10:45' })
        await wrapper.get('button[aria-label="2026-10-21"]').trigger('click')
      }
      await wrapper.vm.$nextTick()
      expect(wrapper.emitted('update:modelValue').at(-1)[0]).toBe('2026-10-21 10:45')
    } finally {
      wrapper.unmount()
    }
  })

  it(`keeps ${interactiveMode} endpoint selection while editing floating time and date`, async () => {
    const wrapper = mount(DateRangePicker, {
      props: {
        rangeGrouping: 'endpoint',
        interactiveMode,
        showTime: true,
        timeFields: ['hour', 'minute'],
        format: 'YYYY-MM-DD HH:mm',
        valueFormat: 'YYYY-MM-DD HH:mm',
        modelValue: ['2026-10-20 09:30', '2026-10-25 18:00'],
      },
    })
    try {
      await wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
      if (interactiveMode === 'picker') {
        expect(wrapper.getComponent(Picker).props('columns')).toHaveLength(3)
        await wrapper.findAll('.mp-date-wheel__views button')[1].trigger('click')
        const timePicker = wrapper.getComponent(Picker)
        expect(timePicker.props('columns')).toHaveLength(2)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        timePicker.vm.$emit('change', ['19', '45'])
        await wrapper.vm.$nextTick()
        await wrapper.findAll('.mp-date-wheel__views button')[0].trigger('click')
        wrapper.get('.mp-date-range-picker__date-main').getComponent(Picker).vm.$emit('change', ['2026', '10', '26'])
      } else {
        const timePicker = wrapper.get('.mp-date-range-picker__floating-time').getComponent(Picker)
        expect(timePicker.props('columns')).toHaveLength(2)
        expect(wrapper.emitted('update:modelValue')).toBeUndefined()
        timePicker.vm.$emit('change', ['19', '45'])
        await wrapper.vm.$nextTick()
        await wrapper.get('button[aria-label="2026-10-26"]').trigger('click')
      }
      await wrapper.vm.$nextTick()
      expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(['2026-10-20 09:30', '2026-10-26 19:45'])
    } finally {
      wrapper.unmount()
    }
  })
}

it('preserves a pending first date while switching endpoints and choosing the second date', async () => {
  const wrapper = mount(DateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      showTime: true,
      timeFields: ['hour', 'minute'],
      format: 'YYYY-MM-DD HH:mm',
      valueFormat: 'YYYY-MM-DD HH:mm',
      modelValue: ['2026-10-20 09:30', '2026-10-25 18:00'],
    },
  })
  try {
    await wrapper.get('button[aria-label="2026-10-21"]').trigger('click')
    await wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
    await wrapper.get('button[aria-label="2026-10-24"]').trigger('click')
    expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(['2026-10-21 09:30', '2026-10-24 18:00'])
  } finally {
    wrapper.unmount()
  }
})
