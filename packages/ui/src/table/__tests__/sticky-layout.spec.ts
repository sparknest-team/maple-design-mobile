import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { expect, test, vi } from 'vitest'
import Table from '..'
import Scrollbar from '../../_components/selection-scrollbar'

const columns = [
  { title: 'Order', dataIndex: 'id', width: 140, fixed: 'left' as const },
  { title: 'Destination', dataIndex: 'destination', width: 220 },
  { title: 'Tracking', dataIndex: 'tracking', width: 220 },
]

const data = Array.from({ length: 12 }, (_, index) => ({
  key: String(index + 1),
  id: `#${index + 1}`,
  destination: `Depot ${index + 1}`,
  tracking: `WH-${5100 + index}`,
}))

test('sticky header and sticky pagination expose scrollport visibility and keep horizontal scrollbar when scrollbar is enabled', async () => {
  const clientWidthSpy = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(function (
    this: HTMLElement,
  ) {
    return this.classList.contains('mp-table-container') ? 320 : 0
  })

  const wrapper = mount(Table, {
    props: {
      columns,
      data,
      stickyHeader: 16,
      stickyPagination: 8,
      scrollbar: true,
      pagination: { pageSize: 5 },
    },
  })

  try {
    window.dispatchEvent(new Event('resize'))
    await nextTick()
    const root = wrapper.get('.mp-table')
    expect(root.classes()).toContain('mp-table-scrollport-visible')

    const stickyHeader = wrapper.get('.mp-table-header-sticky')
    expect(stickyHeader.attributes('style')).toContain('top: 16px')

    const stickyFooter = wrapper.get('.mp-table-footer-sticky')
    expect(stickyFooter.attributes('style')).toContain('bottom: 8px')

    const bodyScrollbar = wrapper.findAllComponents(Scrollbar).find((item) => item.find('.mp-table-body').exists())
    expect(bodyScrollbar).toBeTruthy()
    expect(bodyScrollbar!.props('disableHorizontal')).toBe(false)
  } finally {
    wrapper.unmount()
    clientWidthSpy.mockRestore()
  }
})
