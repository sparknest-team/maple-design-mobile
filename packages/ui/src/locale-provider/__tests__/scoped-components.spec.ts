import { h, nextTick, ref } from 'vue'
import enUSDefault, { enUS as enUSNamed } from '@maple-design/ui-vue/locale/en-US'
import jaJPDefault, { jaJP as jaJPNamed } from '@maple-design/ui-vue/locale/ja-JP'
import { mount } from '@vue/test-utils'
import { expect, test } from 'vitest'
import Alert from '../../alert'
import DateField from '../../date'
import DateRange from '../../date-range'
import Empty from '../../empty'
import Locale from '../../locale'
import { MapSelect } from '../../map'
import Pagination from '../../pagination'
import Search from '../../search'
import Table from '../../table'
import Time from '../../time'
import Upload from '../../upload'
import LocaleProvider from '../index'

test('single-locale subpath exports provide both default and named pure message packs', () => {
  expect(enUSDefault).toBe(enUSNamed)
  expect(enUSDefault['upload.buttonText']).toBe('Upload')
  expect(jaJPDefault).toBe(jaJPNamed)
  expect(jaJPDefault.datePickerHint).toBe('日付を選択')
  expect(Locale.jaJP).toBeDefined()
  expect(Locale.jaJP.datePickerHint).toBe('日付を選択')
})

test('LocaleProvider switches Upload, Search, Date, DateRange, Time, MapSelect, Alert, Empty, Pagination, and Table without mutating global Locale', async () => {
  Locale.use('zh-CN')
  const activeLocale = ref<'en-US' | 'ja-JP'>('en-US')
  const popupHost = document.createElement('div')
  document.body.appendChild(popupHost)

  const wrapper = mount({
    render: () =>
      h('div', [
        h('section', { id: 'global-scope' }, [
          h(Upload, { editMode: 'direct' }),
          h(Search, { showAction: true }),
          h(DateField),
          h(Empty),
        ]),
        h(
          LocaleProvider,
          {
            locale: activeLocale.value,
            messages: {
              'en-US': enUSDefault,
              'ja-JP': jaJPDefault,
            },
          },
          {
            default: () =>
              h('section', { id: 'scoped' }, [
                h(Upload, { editMode: 'direct' }),
                h(Search, { showAction: true, actionType: 'search' }),
                h(Search, { class: 'scoped-cancel-search', showAction: true, actionType: 'cancel' }),
                h(DateField, { class: 'scoped-date' }),
                h(DateRange, { class: 'scoped-date-range' }),
                h(Time, { class: 'scoped-time' }),
                h(MapSelect, { class: 'scoped-map-select', open: true, popupContainer: popupHost }),
                h(Alert, { class: 'scoped-alert', closable: true }),
                h(Empty, { class: 'scoped-empty' }),
                h(Pagination, { class: 'scoped-pagination', total: 30 }),
                h(Table, { class: 'scoped-table' }),
              ]),
          },
        ),
      ]),
  })

  try {
    await nextTick()
    const globalScope = () => wrapper.get('#global-scope')
    const scoped = () => wrapper.get('#scoped')

    // Global scope stays in zh-CN untouched
    expect(Locale.currentMessage.value.lang).toBe('zh-CN')
    expect(globalScope().text()).toContain('上传')
    expect(globalScope().text()).toContain('取消')
    expect(globalScope().text()).toContain('选择日期')
    expect(globalScope().text()).toContain('暂无数据')

    // Scoped components render in en-US
    expect(scoped().getComponent(Upload).text()).toContain('Upload')
    expect(scoped().text()).toContain('Search')
    expect(scoped().find('.scoped-cancel-search').text()).toContain('Cancel')
    expect(scoped().find('.scoped-date').text()).toContain('SELECT DATE')
    expect(scoped().find('.scoped-date-range').text()).toContain('Select a date range')
    expect(scoped().find('.scoped-time').text()).toContain('SELECT TIME')
    expect(scoped().find('.scoped-map-select').text()).toContain('Please select')
    expect(popupHost.textContent).toContain('Select Location')
    expect(popupHost.textContent).toContain('Confirm')
    expect(scoped().find('.scoped-alert [role="button"]').attributes('aria-label')).toBe('Close')
    expect(scoped().find('.scoped-empty').text()).toContain('No Data')
    expect(scoped().find('nav.scoped-pagination').attributes('aria-label')).toBe('Pagination')
    expect(scoped().find('.scoped-table [role="region"]').attributes('aria-label')).toBe('Scrollable table')

    // Reactively switch LocaleProvider to ja-JP; global scope still remains zh-CN
    activeLocale.value = 'ja-JP'
    await nextTick()

    expect(Locale.currentMessage.value.lang).toBe('zh-CN')
    expect(globalScope().text()).toContain('上传')
    expect(scoped().getComponent(Upload).text()).toContain('アップロード')
    expect(scoped().text()).toContain('検索')
    expect(scoped().find('.scoped-cancel-search').text()).toContain('キャンセル')
    expect(scoped().find('.scoped-date').text()).toContain('日付を選択')
    expect(scoped().find('.scoped-date-range').text()).toContain('日付範囲を選択')
    expect(scoped().find('.scoped-time').text()).toContain('時間を選択')
    expect(scoped().find('.scoped-alert [role="button"]').attributes('aria-label')).toBe('閉じる')
    expect(scoped().find('.scoped-empty').text()).toContain('データがありません')
    expect(scoped().find('nav.scoped-pagination').attributes('aria-label')).toBe('ページネーション')
    expect(scoped().find('.scoped-table [role="region"]').attributes('aria-label')).toBe('スクロール可能な表')
  } finally {
    wrapper.unmount()
    popupHost.remove()
  }
})
