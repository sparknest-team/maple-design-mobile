import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'
import Button from '../../button'
import { RadioGroup } from '../../radio'
import Space from '../../space'
import Switch from '../../switch'
import BasicDemo from '../example/demos/basic.vue'
import EditModeDemo from '../example/demos/edit-mode.vue'
import MapComponent, { MapSelect } from '../index'

describe('Map offline demo', () => {
  test('runs without credentials, exposes fallback and changes local values', async () => {
    const wrapper = mount(BasicDemo, {
      global: { components: { MpMap: MapComponent, MpButton: Button, MpSpace: Space } },
    })
    try {
      await nextTick()
      expect(wrapper.get('[role="status"]').text()).toContain('北京示例位置')
      expect(wrapper.find('img').exists()).toBe(false)
      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
      await wrapper.findAll('button')[0].trigger('click')
      expect(wrapper.get('[role="status"]').text()).toContain('上海示例位置')
      await wrapper.findAll('button')[1].trigger('click')
      expect(wrapper.get('[role="status"]').text()).toContain('北京示例位置')
    } finally {
      wrapper.unmount()
    }
  })

  test('switches interaction state, MapSelect edit-mode, and address edit button dynamically', async () => {
    const wrapper = mount(EditModeDemo, {
      global: {
        components: {
          MpMap: MapComponent,
          MpMapSelect: MapSelect,
          MpRadioGroup: RadioGroup,
          MpSpace: Space,
          MpSwitch: Switch,
        },
      },
    })
    try {
      await nextTick()
      expect(wrapper.find('.mp-map__poi-edit-button').exists()).toBe(true)
      expect(wrapper.find('.mp-map--readonly').exists()).toBe(false)
      expect(wrapper.find('.mp-map--disabled').exists()).toBe(false)

      expect(wrapper.find('.mp-map-select--popup').exists()).toBe(true)
      expect(wrapper.find('.mp-field-presentation__reference').exists()).toBe(true)

      const directRadio = wrapper.find('input[type="radio"][value="direct"]')
      await directRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.mp-field-decorator').exists()).toBe(true)

      const popupRadio = wrapper.find('input[type="radio"][value="popup"]')
      await popupRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.mp-map-select--popup').exists()).toBe(true)
      expect(wrapper.find('.mp-field-presentation__reference').exists()).toBe(true)

      const readonlyRadio = wrapper.find('input[type="radio"][value="readonly"]')
      await readonlyRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.mp-map--readonly').exists()).toBe(true)
      expect(wrapper.find('.mp-map__poi-edit-button').exists()).toBe(false)

      const disabledRadio = wrapper.find('input[type="radio"][value="disabled"]')
      await disabledRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.mp-map--disabled').exists()).toBe(true)

      const readPrettyRadio = wrapper.find('input[type="radio"][value="read-pretty"]')
      await readPrettyRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.mp-map-select--read-pretty').exists()).toBe(true)
      expect(wrapper.find('.mp-map--readonly').exists()).toBe(true)

      const editableRadio = wrapper.find('input[type="radio"][value="editable"]')
      await editableRadio.setValue(true)
      await nextTick()
      expect(wrapper.find('.mp-map__poi-edit-button').exists()).toBe(true)

      await wrapper.find('.mp-switch').trigger('click')
      await nextTick()
      expect(wrapper.find('.mp-map__poi-edit-button').exists()).toBe(false)
    } finally {
      wrapper.unmount()
    }
  })
})
