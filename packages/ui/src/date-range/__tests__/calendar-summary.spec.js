import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import DatePanelContent from '../../date/presentation/DatePanelContent.vue'
import Picker from '../../picker/Picker.vue'
import DateRangePicker from '../DateRangePicker.vue'

it('shows clickable top endpoint tabs navigating without committing a date range', async () => {
  const wrapper = mount(DateRangePicker, {
    props: { rangeGrouping: 'endpoint', type: 'date', modelValue: ['2026-09-10', '2026-11-18'] },
  })
  const header = wrapper.get('.mp-date-panel__header').element
  expect(header.parentElement.firstElementChild).toBe(header)
  expect(wrapper.get('.mp-date-range-picker').classes()).toContain('mp-date-range-picker--calendar')
  expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
  const tabs = wrapper.findAll('.mp-date-panel__endpoint-tab')
  expect(tabs.map((button) => button.text())).toEqual(['开始', '结束'])
  await tabs[1].trigger('click')
  expect(wrapper.emitted('update:pickerValue').at(-1)[0]).toEqual(['2026-11-01', '2026-12-01'])
  expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  wrapper.unmount()
})

for (const [type, values, startWheel, endWheel] of [
  ['month', ['2026-09', '2027-02'], ['2026', '09'], ['2027', '02']],
  ['quarter', ['2026-04', '2027-10'], ['2026', '04'], ['2027', '10']],
  ['year', ['2026', '2028'], ['2026'], ['2028']],
]) {
  it(`shows clickable top endpoint tabs switching the active wheel without committing a ${type} range`, async () => {
    const wrapper = mount(DateRangePicker, { props: { rangeGrouping: 'endpoint', type, modelValue: values } })
    const header = wrapper.get('.mp-date-panel__header').element
    expect(header.parentElement.firstElementChild).toBe(header)
    expect(wrapper.get('.mp-date-range-picker').classes()).not.toContain('mp-date-range-picker--calendar')
    expect(wrapper.find('.mp-date-range-picker__summaries').exists()).toBe(false)
    expect(wrapper.getComponent(Picker).props('modelValue')).toEqual(startWheel)
    const tabs = wrapper.findAll('.mp-date-panel__endpoint-tab')
    expect(tabs.map((button) => button.text())).toEqual(['开始', '结束'])
    await tabs[1].trigger('click')
    expect(wrapper.getComponent(Picker).props('modelValue')).toEqual(endWheel)
    expect(wrapper.emitted('update:pickerValue')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })
}

it('stages the pending first date and updates both endpoints before confirmation', async () => {
  const wrapper = mount(DateRangePicker, {
    props: {
      rangeGrouping: 'endpoint',
      modelValue: ['2026-09-22', '2026-09-24'],
      pickerValue: ['2026-09-01', '2026-10-01'],
      disableConfirm: false,
    },
  })
  const draft = () => wrapper.getComponent(DatePanelContent).props('value')
  await wrapper.get('button[aria-label="2026-09-10"]').trigger('click')
  expect(draft()).toEqual(['2026-09-10', '2026-09-24'])
  expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  await wrapper.findAll('.mp-date-panel__endpoint-tab')[1].trigger('click')
  await wrapper.get('button[aria-label="2026-09-12"]').trigger('click')
  expect(draft()).toEqual(['2026-09-10', '2026-09-12'])
  await wrapper.get('.mp-date-panel-actions .mp-button:last-child').trigger('click')
  expect(wrapper.emitted('update:modelValue').at(-1)[0]).toEqual(['2026-09-10', '2026-09-12'])
  await wrapper.setProps({ modelValue: [] })
  expect(draft()).toEqual([])
  wrapper.unmount()
})
