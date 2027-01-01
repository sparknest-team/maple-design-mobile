import { nextTick, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, test, vi } from 'vitest'
import Form from '../../form/Form.vue'
import FormItem from '../../form/FormItem.vue'
import { Map, MapSelect, type MapSelectInstance } from '../index'
import { createMockMapProvider } from './map.test'

describe('MapSelect mobile bottom-sheet & form integration', () => {
  test('does not mutate external modelValue and supports clear with custom emptyValue', async () => {
    const external = { longitude: 116.4, latitude: 39.9, address: 'Beijing HQ' }
    const snapshot = { ...external }
    const current = ref<any>(external)

    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            editMode="direct"
            modelValue={current.value}
            onUpdate:modelValue={(v: any) => {
              current.value = v
            }}
            clearable
            emptyValue={null}
          />
        )
      },
    })

    await flushPromises()
    expect(external).toEqual(snapshot)
    expect(wrapper.find('.mp-map-select__value').text()).toBe('Beijing HQ')

    await wrapper.find('.mp-field-decorator__clear-btn').trigger('click')
    await nextTick()
    expect(current.value).toBeNull()
    expect(external).toEqual(snapshot)
    wrapper.unmount()
  })

  test('supports readPretty, emptyText, custom read slot, and Form disabled inheritance', async () => {
    const val = { longitude: 121.47, latitude: 31.23, address: 'Shanghai Bund', name: 'Bund' }

    const pretty = mount(MapSelect, {
      props: {
        modelValue: val,
        readPretty: true,
        showName: true,
      },
      slots: {
        read: ({ text, coordinates }: any) => `Custom: ${text} @ ${coordinates?.join(',')}`,
      },
    })
    expect(pretty.classes()).toContain('mp-map-select--read-pretty')
    expect(pretty.classes()).toContain('mp-field-presentation-host')
    expect(pretty.find('.mp-field-presentation__read').exists()).toBe(true)
    expect(pretty.text()).toBe('Custom: Bund (Shanghai Bund) @ 121.47,31.23')
    pretty.unmount()

    const emptyPretty = mount(MapSelect, {
      props: {
        modelValue: null,
        readPretty: true,
        emptyText: 'No location selected',
      },
    })
    expect(emptyPretty.text()).toBe('No location selected')
    emptyPretty.unmount()

    const inDisabledForm = mount({
      setup() {
        return () => (
          <Form model={{ loc: val }} disabled>
            <FormItem field="loc" label="Location">
              <MapSelect editMode="direct" modelValue={val} />
            </FormItem>
          </Form>
        )
      },
    })
    expect(inDisabledForm.find('.mp-field-decorator--disabled').exists()).toBe(true)
    await inDisabledForm.find('.mp-map-select__trigger').trigger('click')
    await nextTick()
    expect(document.body.querySelector('.mp-map-select__sheet')).toBeNull()
    inDisabledForm.unmount()
  })

  test('isolates bottom-sheet Popup draft, runs beforeCommit guard, and commits on confirmation', async () => {
    const mock = createMockMapProvider()
    const committed = ref<any>({ longitude: 116.4, latitude: 39.9, address: 'Initial' })
    let allowCommit = false
    const beforeCommit = vi.fn(async () => allowCommit)

    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            modelValue={committed.value}
            onUpdate:modelValue={(v: any) => {
              committed.value = v
            }}
            provider={mock.provider}
            geocoder={async (lng, lat) => ({ address: `Addr ${lng},${lat}` })}
            beforeCommit={beforeCommit}
            popupContainer={false}
          />
        )
      },
    })

    await wrapper.find('.mp-map-select__trigger').trigger('click')
    await flushPromises()

    mock.emitMoveEnd(120.2, 30.3)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    expect(committed.value.address).toBe('Initial')

    const confirmBtn = wrapper.findAll('button').find((b) => /确认|确定|Ok|Confirm/i.test(b.text()))
    expect(confirmBtn).toBeDefined()

    await confirmBtn!.trigger('click')
    await flushPromises()
    expect(beforeCommit).toHaveBeenCalledTimes(1)
    expect(committed.value.address).toBe('Initial')

    allowCommit = true
    await confirmBtn!.trigger('click')
    await flushPromises()
    expect(committed.value).toMatchObject({
      longitude: 120.2,
      latitude: 30.3,
      address: 'Addr 120.2,30.3',
    })

    wrapper.unmount()
  })

  test('resolves display address for coordinate-only modelValue (including 0,0) without mutating external modelValue until confirmed', async () => {
    const mock = createMockMapProvider()
    const model = ref<any>({ longitude: 0, latitude: 0 })
    const onChange = vi.fn()
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Origin ${lng},${lat}`,
      province: 'Ocean',
    }))

    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            modelValue={model.value}
            onUpdate:modelValue={(v: any) => {
              model.value = v
            }}
            onChange={onChange}
            provider={mock.provider}
            geocoder={geocoder}
            popupContainer={false}
          />
        )
      },
    })

    await flushPromises()
    expect(geocoder).toHaveBeenCalledWith(0, 0, expect.objectContaining({ signal: expect.any(AbortSignal) }))
    expect(wrapper.find('.mp-map-select__trigger').text()).toBe('Origin 0,0')
    expect(model.value).toEqual({ longitude: 0, latitude: 0 })
    expect(onChange).not.toHaveBeenCalled()

    await wrapper.find('.mp-map-select__trigger').trigger('click')
    await flushPromises()
    expect(geocoder).toHaveBeenCalledTimes(1)
    const confirmBtn = wrapper.findAll('button').find((b) => /确认|确定|Ok|Confirm/i.test(b.text()))
    await confirmBtn!.trigger('click')
    await flushPromises()
    expect(model.value).toMatchObject({
      longitude: 0,
      latitude: 0,
      address: 'Origin 0,0',
      province: 'Ocean',
    })
    expect(onChange).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  test('forwards safe popupProps to Popup and disables confirm button while inner Map geocodes', async () => {
    const mock = createMockMapProvider()
    let resolveGeocode!: (res: { address: string }) => void
    const geocoder = vi.fn(
      () =>
        new Promise<{ address: string }>((resolve) => {
          resolveGeocode = resolve
        }),
    )

    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            modelValue={{ longitude: 116.4, latitude: 39.9, address: 'Initial' }}
            provider={mock.provider}
            geocoder={geocoder}
            popupProps={{ round: false, open: false }}
            popupContainer={false}
          />
        )
      },
    })

    await wrapper.find('.mp-map-select__trigger').trigger('click')
    await flushPromises()

    const sheetEl = wrapper.find('.mp-map-select__sheet')
    expect(sheetEl.exists()).toBe(true)

    mock.emitMoveEnd(120.2, 30.3)
    await nextTick()

    const confirmBtn = wrapper.findAll('button').find((b) => /确认|确定|Ok|Confirm/i.test(b.text()))
    expect(confirmBtn).toBeDefined()
    expect(confirmBtn!.attributes('disabled')).toBeDefined()

    await new Promise((r) => setTimeout(r, 150))
    resolveGeocode({ address: 'Resolved Async' })
    await flushPromises()
    expect(confirmBtn!.attributes('disabled')).toBeUndefined()

    wrapper.unmount()
  })

  test('inherits Map.setPropsDefaults, forwards provider/serviceHost/mapId/locator, separates silent backfill from change, supports open()/close(), and shows inner POI name', async () => {
    const mock = createMockMapProvider()
    const customLocator = vi.fn(async () => ({ lng: 116.4, lat: 39.9, coordinateType: 'gcj02' as const }))
    const defaultGeocoder = vi.fn(async (lng: number, lat: number) => ({
      name: `POI ${lng},${lat}`,
      address: `Road ${lng},${lat}`,
    }))
    const onChange = vi.fn()
    const model = ref<any>({ longitude: 116.4, latitude: 39.9 })
    const pickerRef = ref<MapSelectInstance | null>(null)

    Map.setPropsDefaults({
      geocoder: defaultGeocoder,
      controls: { scale: true, fullscreen: true },
    })

    try {
      const wrapper = mount({
        setup() {
          return () => (
            <MapSelect
              ref={pickerRef}
              modelValue={model.value}
              onUpdate:modelValue={(v: any) => {
                model.value = v
              }}
              onChange={onChange}
              provider={mock.provider}
              serviceHost="https://proxy.example.com/_AMapService"
              mapId="MY_MAP_ID"
              locator={customLocator}
              center={[121.4737, 31.2304]}
              popupContainer={false}
            />
          )
        },
      })

      await flushPromises()
      expect(defaultGeocoder).toHaveBeenCalledTimes(1)
      expect(model.value).toEqual({ longitude: 116.4, latitude: 39.9 })
      expect(onChange).not.toHaveBeenCalled()
      expect(wrapper.find('.mp-map-select__trigger').text()).toBe('Road 116.4,39.9')

      pickerRef.value?.open()
      await flushPromises()
      expect(wrapper.find('.mp-map-select__sheet').exists()).toBe(true)
      expect(wrapper.find('.mp-map__poi-name').text()).toBe('POI 116.4,39.9')
      expect(defaultGeocoder).toHaveBeenCalledTimes(1)

      pickerRef.value?.close()
      await flushPromises()
      expect(wrapper.find('.mp-map-select__trigger').attributes('aria-expanded')).toBe('false')
      expect(wrapper.find('.mp-map').exists()).toBe(false)

      wrapper.unmount()
    } finally {
      Map.setPropsDefaults({
        geocoder: undefined,
        controls: undefined,
      })
    }
  })

  test('disables confirm button and shows placeholder in center bubble when no location is selected', async () => {
    const mock = createMockMapProvider()
    const committed = ref<any>(null)
    const onChange = vi.fn()
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Selected ${lng},${lat}`,
    }))

    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            editMode="direct"
            modelValue={committed.value}
            onUpdate:modelValue={(v: any) => {
              committed.value = v
            }}
            onChange={onChange}
            provider={mock.provider}
            geocoder={geocoder}
            clearable
            emptyValue={null}
            popupContainer={false}
          />
        )
      },
    })

    await wrapper.find('.mp-map-select__trigger').trigger('click')
    await flushPromises()

    expect(geocoder).not.toHaveBeenCalled()
    expect(wrapper.find('.mp-map__poi-address').text()).toBe('请选择')
    const confirmBtn = wrapper.findAll('button').find((b) => /确认|确定|Ok|Confirm/i.test(b.text()))
    expect(confirmBtn).toBeDefined()
    expect(confirmBtn!.attributes('disabled')).toBeDefined()

    await confirmBtn!.trigger('click')
    await flushPromises()
    expect(onChange).not.toHaveBeenCalled()
    expect(committed.value).toBeNull()
    expect(wrapper.find('.mp-map-select__sheet').exists()).toBe(true)

    mock.emitMoveEnd(120.2, 30.3)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    expect(wrapper.find('.mp-map__poi-address').text()).toBe('Selected 120.2,30.3')
    expect(confirmBtn!.attributes('disabled')).toBeUndefined()

    await confirmBtn!.trigger('click')
    await flushPromises()
    expect(committed.value).toMatchObject({
      longitude: 120.2,
      latitude: 30.3,
      address: 'Selected 120.2,30.3',
    })
    expect(onChange).toHaveBeenCalledTimes(1)

    await wrapper.find('.mp-field-decorator__clear-btn').trigger('click')
    await nextTick()
    expect(committed.value).toBeNull()

    await wrapper.find('.mp-map-select__trigger').trigger('click')
    await flushPromises()
    expect(wrapper.find('.mp-map__poi-address').text()).toBe('请选择')
    const reopenedConfirmBtn = wrapper.findAll('button').find((b) => /确认|确定|Ok|Confirm/i.test(b.text()))
    expect(reopenedConfirmBtn!.attributes('disabled')).toBeDefined()

    wrapper.unmount()
  })

  test('defaults to popup FieldReference + standard EditorPanel sheet and supports footer clear & readonly guard', async () => {
    const val = { longitude: 121.47, latitude: 31.23, address: 'Shanghai Bund' }
    const model = ref<any>(val)
    const onClear = vi.fn()

    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            modelValue={model.value}
            onUpdate:modelValue={(v: any) => {
              model.value = v
            }}
            onClear={onClear}
            clearable
            emptyValue={null}
            popupContainer={false}
          />
        )
      },
    })

    expect(wrapper.find('.mp-field-decorator').exists()).toBe(false)
    expect(wrapper.find('.mp-field-presentation__reference').exists()).toBe(true)
    expect(wrapper.find('.mp-field-presentation__reference').text()).toBe('Shanghai Bund')

    await wrapper.find('.mp-field-presentation__reference').trigger('click')
    await flushPromises()
    expect(wrapper.find('.mp-field-presentation__panel').exists()).toBe(true)
    expect(wrapper.find('.mp-field-presentation__toolbar').exists()).toBe(true)
    expect(wrapper.find('.mp-field-presentation__close').exists()).toBe(true)
    expect(wrapper.find('.mp-field-presentation__footer .mp-field-presentation__clear').exists()).toBe(true)

    await wrapper.find('.mp-field-presentation__clear').trigger('click')
    await flushPromises()
    expect(model.value).toBeNull()
    expect(onClear).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.mp-field-presentation__reference').attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('.mp-map').exists()).toBe(false)
    wrapper.unmount()

    const roDirect = mount(MapSelect, {
      props: { modelValue: val, editMode: 'direct', readonly: true },
    })
    await roDirect.find('.mp-map-select__trigger').trigger('focus')
    await nextTick()
    expect(roDirect.find('.mp-field-decorator--readonly').exists()).toBe(true)
    expect(roDirect.find('.mp-field-decorator--focus').exists()).toBe(false)
    roDirect.unmount()

    const roPopup = mount(MapSelect, {
      props: { modelValue: val, readonly: true, popupContainer: false },
    })
    expect(roPopup.find('.mp-field-presentation__reference').attributes('aria-disabled')).toBe('true')
    await roPopup.find('.mp-field-presentation__reference').trigger('click')
    await flushPromises()
    expect(roPopup.find('.mp-field-presentation__panel').exists()).toBe(false)
    roPopup.unmount()
  })

  test('renders empty POI class and clears unsaved draft in-place without closing or emitting clear', async () => {
    const mock = createMockMapProvider()
    const model = ref<any>(null)
    const onClear = vi.fn()

    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            modelValue={model.value}
            onUpdate:modelValue={(v: any) => {
              model.value = v
            }}
            onClear={onClear}
            clearable
            emptyValue={null}
            provider={mock.provider}
            geocoder={async (lng, lat) => ({ address: `Draft ${lng},${lat}` })}
            popupContainer={false}
          />
        )
      },
    })

    await wrapper.find('.mp-field-presentation__reference').trigger('click')
    await flushPromises()
    expect(wrapper.find('.mp-map__poi--empty').exists()).toBe(true)
    expect(wrapper.find('.mp-field-presentation__clear').exists()).toBe(false)

    mock.emitMoveEnd(120.2, 30.3)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    expect(wrapper.find('.mp-map__poi--empty').exists()).toBe(false)
    expect(wrapper.find('.mp-field-presentation__clear').exists()).toBe(true)

    await wrapper.find('.mp-field-presentation__clear').trigger('click')
    await flushPromises()
    expect(wrapper.find('.mp-field-presentation__panel').exists()).toBe(true)
    expect(wrapper.find('.mp-map__poi--empty').exists()).toBe(true)
    expect(wrapper.find('.mp-map__poi-address').text()).toBe('请选择')
    const confirmBtn = wrapper.findAll('button').find((b) => /确认|确定|Ok|Confirm/i.test(b.text()))
    expect(confirmBtn!.attributes('disabled')).toBeDefined()
    expect(onClear).not.toHaveBeenCalled()
    expect(model.value).toBeNull()

    wrapper.unmount()
  })

  test('treats modelValue=undefined passthrough as uncontrolled and handles emptyValue=null and defined->undefined safely', async () => {
    const mock = createMockMapProvider()
    const wrapper = mount({
      setup() {
        return () => (
          <MapSelect
            editMode="direct"
            modelValue={undefined}
            provider={mock.provider}
            geocoder={async (lng, lat) => ({ address: `Free ${lng},${lat}` })}
            popupContainer={false}
          />
        )
      },
    })

    await wrapper.find('.mp-map-select__trigger').trigger('click')
    await flushPromises()
    mock.emitMoveEnd(116.45, 39.92)
    await new Promise((r) => setTimeout(r, 150))
    await flushPromises()
    const confirmBtn = wrapper.findAll('button').find((b) => /确认|确定|Ok|Confirm/i.test(b.text()))
    await confirmBtn!.trigger('click')
    await flushPromises()
    expect(wrapper.find('.mp-map-select__value').text()).toBe('Free 116.45,39.92')
    wrapper.unmount()

    const controlled = ref<any>({ longitude: 116.4, latitude: 39.9, address: 'Pinned' })
    const w2 = mount({
      setup() {
        return () => <MapSelect editMode="direct" modelValue={controlled.value} clearable emptyValue={null} />
      },
    })
    await flushPromises()
    expect(w2.find('.mp-map-select__value').text()).toBe('Pinned')
    controlled.value = null
    await nextTick()
    expect(w2.find('.mp-map-select__value').text()).toBe('请选择')
    controlled.value = undefined
    await nextTick()
    expect(w2.find('.mp-map-select__value').text()).toBe('请选择')
    w2.unmount()
  })
})
