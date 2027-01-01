import { h, nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Image, { ImagePreview, ImagePreviewGroup, previewImage } from '..'

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((yes, no) => {
    resolve = yes
    reject = no
  })
  return { promise, resolve, reject }
}

const wrappers: Array<{ unmount(): void }> = []

afterEach(async () => {
  wrappers.splice(0).forEach((w) => w.unmount())
  previewImage.close()
  await flushPromises()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Image family resolveUrl, beforeDownload, and download event', () => {
  it('resolves initial missing src via resolveUrl and respects lazy IntersectionObserver', async () => {
    const callbacks: IntersectionObserverCallback[] = []
    class FakeIO {
      observe = vi.fn()
      disconnect = vi.fn()
      unobserve = vi.fn()
      takeRecords = () => []
      root = null
      rootMargin = ''
      thresholds = []
      constructor(cb: IntersectionObserverCallback) {
        callbacks.push(cb)
      }
    }
    vi.stubGlobal('IntersectionObserver', FakeIO)

    const resolveUrl = vi.fn(async (ctx) => {
      expect(ctx).toEqual({ src: undefined, action: 'thumbnail' })
      return 'https://signed.example/thumb.jpg'
    })

    const lazyWrapper = mount(Image, {
      props: { lazy: true, resolveUrl, previewDisabled: true },
    })
    wrappers.push(lazyWrapper)
    await flushPromises()
    expect(resolveUrl).not.toHaveBeenCalled()

    callbacks[0](
      [{ isIntersecting: true, intersectionRatio: 1 } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    )
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(lazyWrapper.get('img').attributes('src')).toBe('https://signed.example/thumb.jpg')

    const emptyFail = mount(Image, {
      props: { resolveUrl: async () => undefined, previewDisabled: true },
    })
    wrappers.push(emptyFail)
    await flushPromises()
    expect(emptyFail.emitted('error')).toHaveLength(1)
    expect(emptyFail.classes()).toContain('mp-image--loading-error')
  })

  it('retries expired thumbnail URL once via resolveUrl before falling back', async () => {
    const onError = vi.fn()
    const resolveUrl = vi.fn(async ({ src, action }) => {
      expect(action).toBe('thumbnail')
      return src === 'https://expired.example/a.jpg'
        ? 'https://refreshed.example/a.jpg'
        : 'https://still-broken.example/a.jpg'
    })

    const wrapper = mount(Image, {
      props: {
        src: 'https://expired.example/a.jpg',
        fallbackSrc: 'https://fallback.example/a.jpg',
        resolveUrl,
        onError,
        previewDisabled: true,
      },
    })
    wrappers.push(wrapper)

    expect(resolveUrl).not.toHaveBeenCalled()
    await wrapper.get('img').trigger('error')
    await flushPromises()

    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(onError).not.toHaveBeenCalled()
    expect(wrapper.get('img').attributes('src')).toBe('https://refreshed.example/a.jpg')

    // Second error does not call resolveUrl again; falls back to fallbackSrc.
    await wrapper.get('img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(onError).toHaveBeenCalledTimes(1)
    expect(wrapper.get('img').attributes('src')).toBe('https://fallback.example/a.jpg')
  })

  it('resolves preview URL proactively, retries once on error, and guards download in ImagePreview', async () => {
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const gate = deferred<boolean>()
    const onDownload = vi.fn()
    let previewCalls = 0
    const resolveUrl = vi.fn(async ({ src, action }) => {
      if (action === 'preview') {
        previewCalls++
        return `https://signed.example/preview-v${previewCalls}.jpg`
      }
      return `https://signed.example/download?from=${encodeURIComponent(src ?? '')}`
    })
    const beforeDownload = vi.fn(() => gate.promise)

    const wrapper = mount(ImagePreview, {
      attachTo: document.body,
      props: {
        src: 'https://raw.example/origin.jpg',
        defaultOpen: true,
        popupContainer: false,
        showToolbar: true,
        actionsLayout: ['download'],
        resolveUrl,
        beforeDownload,
        onDownload,
      },
    })
    wrappers.push(wrapper)

    expect(wrapper.find('.mp-image-preview__loading').exists()).toBe(true)
    await flushPromises()
    expect(wrapper.get('[data-image-preview-image]').attributes('src')).toBe('https://signed.example/preview-v1.jpg')

    // Retry once on 403 preview error
    await wrapper.get('[data-image-preview-image]').trigger('error')
    await flushPromises()
    expect(wrapper.get('[data-image-preview-image]').attributes('src')).toBe('https://signed.example/preview-v2.jpg')
    await wrapper.get('[data-image-preview-image]').trigger('load')
    expect(wrapper.find('.mp-image-preview__loading').exists()).toBe(false)

    // Click download: locks button while beforeDownload Promise is pending
    const downloadBtn = wrapper.get('[data-image-preview-action="download"]')
    await downloadBtn.trigger('click')
    await nextTick()
    expect(downloadBtn.attributes('disabled')).toBeDefined()
    await downloadBtn.trigger('click')
    expect(beforeDownload).toHaveBeenCalledTimes(1)
    expect(beforeDownload).toHaveBeenCalledWith({
      url: 'https://signed.example/download?from=https%3A%2F%2Fsigned.example%2Fpreview-v2.jpg',
    })

    // Vetoing download suppresses anchor click and download event
    gate.resolve(false)
    await flushPromises()
    expect(downloadBtn.attributes('disabled')).toBeUndefined()
    expect(anchorClick).not.toHaveBeenCalled()
    expect(onDownload).not.toHaveBeenCalled()

    // Allowing download triggers anchor click and emits download
    await wrapper.setProps({ beforeDownload: async () => true })
    await downloadBtn.trigger('click')
    await flushPromises()
    expect(anchorClick).toHaveBeenCalledTimes(1)
    expect((anchorClick.mock.instances.at(-1) as HTMLAnchorElement | undefined)?.target).toBe('_blank')
    expect((anchorClick.mock.instances.at(-1) as HTMLAnchorElement | undefined)?.rel).toBe('noopener noreferrer')
    expect(onDownload).toHaveBeenCalledWith({
      url: 'https://signed.example/download?from=https%3A%2F%2Fsigned.example%2Fpreview-v2.jpg',
    })

    // Closing and reopening reuses the resolved preview URL (0 extra preview calls),
    // while a subsequent 403 error on reopen triggers a single refresh retry
    const callsBeforeClose = resolveUrl.mock.calls.length
    ;(wrapper.vm as any).close()
    await flushPromises()
    ;(wrapper.vm as any).open()
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(callsBeforeClose)
    expect(wrapper.get('[data-image-preview-image]').attributes('src')).toBe('https://signed.example/preview-v2.jpg')

    await wrapper.get('[data-image-preview-image]').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(callsBeforeClose + 1)
    expect(resolveUrl).toHaveBeenLastCalledWith({
      src: 'https://signed.example/preview-v2.jpg',
      action: 'preview',
    })
    expect(wrapper.get('[data-image-preview-image]').attributes('src')).toBe('https://signed.example/preview-v3.jpg')
  })

  it('bridges Image standalone preview resolveUrl, beforeDownload, and download event', async () => {
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const onDownload = vi.fn()
    const resolveUrl = vi.fn(async ({ action }) => `https://signed.example/${action}.jpg`)

    const wrapper = mount(Image, {
      attachTo: document.body,
      props: {
        popupContainer: false,
        resolveUrl,
        previewProps: { showToolbar: true, actionsLayout: ['download'] },
        beforeDownload: async ({ url }) => Boolean(url?.includes('download.jpg')),
        onDownload,
      },
    })
    wrappers.push(wrapper)
    await flushPromises()
    await wrapper.get('img').trigger('load')
    await wrapper.get('img').trigger('click')
    await flushPromises()

    expect(wrapper.get('[data-image-preview-image]').attributes('src')).toBe('https://signed.example/preview.jpg')
    await wrapper.get('[data-image-preview-action="download"]').trigger('click')
    await flushPromises()

    expect(anchorClick).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledWith({ url: 'https://signed.example/download.jpg' })
    expect(wrapper.emitted('download')).toEqual([[{ url: 'https://signed.example/download.jpg' }]])
  })

  it('passes 0-based index to ImagePreviewGroup slots, resolveUrl, beforeDownload, and child fallbacks', async () => {
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const extraScopes: Array<{ url: string | undefined; index: number }> = []
    const actionScopes: Array<{ url: string | undefined; index: number }> = []
    let groupCallCount = 0
    const groupResolve = vi.fn(
      async ({ index, action }) => `https://group.example/${action}-${index}-v${++groupCallCount}.jpg`,
    )
    const childResolve = vi.fn(async ({ action }) => `https://child0.example/${action}.jpg`)
    const childDownload = vi.fn()
    const groupDownload = vi.fn()

    const wrapper = mount(ImagePreviewGroup, {
      attachTo: document.body,
      props: {
        popupContainer: false,
        showToolbar: true,
        actionsLayout: ['download'],
        resolveUrl: groupResolve,
        onDownload: groupDownload,
      },
      slots: {
        default: () => [
          h(Image, { resolveUrl: childResolve, onDownload: childDownload }),
          h(Image, { src: 'https://raw.example/second.jpg' }),
        ],
        extra: (scope: { url: string | undefined; index: number }) => {
          extraScopes.push(scope)
          return h('span', { class: 'extra-scope' }, `${scope.index}:${scope.url}`)
        },
        actions: (scope: { url: string | undefined; index: number }) => {
          actionScopes.push(scope)
          return h('span', { class: 'actions-scope' }, `${scope.index}`)
        },
      },
    })
    wrappers.push(wrapper)
    await flushPromises()

    // Open at index 0 (uses child 0 handlers)
    ;(wrapper.vm as any).open(0)
    await flushPromises()

    expect(childResolve).toHaveBeenCalledWith({
      src: 'https://child0.example/thumbnail.jpg',
      action: 'preview',
    })
    expect(groupResolve).not.toHaveBeenCalled()
    expect(extraScopes.at(-1)).toEqual({ url: 'https://child0.example/preview.jpg', index: 0 })
    expect(actionScopes.at(-1)).toEqual({ url: 'https://child0.example/preview.jpg', index: 0 })

    await wrapper.get('[data-image-preview-action="download"]').trigger('click')
    await flushPromises()
    expect(childResolve).toHaveBeenCalledWith({
      src: 'https://child0.example/preview.jpg',
      action: 'download',
    })
    expect(anchorClick).toHaveBeenCalledTimes(1)
    expect(childDownload).toHaveBeenCalledWith({ url: 'https://child0.example/download.jpg' })
    expect(groupDownload).toHaveBeenCalledWith({ url: 'https://child0.example/download.jpg', index: 0 })

    // Navigate to index 1 (falls back to group resolveUrl)
    ;(wrapper.vm as any).to(1)
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledTimes(1)
    expect(groupResolve).toHaveBeenCalledWith({
      src: 'https://raw.example/second.jpg',
      index: 1,
      action: 'preview',
    })
    expect(extraScopes.at(-1)).toEqual({ url: 'https://group.example/preview-1-v1.jpg', index: 1 })

    // 403 slide error at index 1 retries once
    const slideImgs = wrapper.findAll('[data-image-preview-slide] img')
    await slideImgs[1].trigger('error')
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledTimes(2)
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: 'https://group.example/preview-1-v1.jpg',
      index: 1,
      action: 'preview',
    })

    // Closing and reopening group reuses already-resolved URLs with 0 duplicate calls,
    // while a subsequent 403 error after reopen triggers a single retry
    ;(wrapper.vm as any).close()
    await flushPromises()
    ;(wrapper.vm as any).open(1)
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledTimes(2)
    expect(extraScopes.at(-1)).toEqual({ url: 'https://group.example/preview-1-v2.jpg', index: 1 })

    await wrapper.findAll('[data-image-preview-slide] img')[1].trigger('error')
    await flushPromises()
    expect(groupResolve).toHaveBeenCalledTimes(3)
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: 'https://group.example/preview-1-v2.jpg',
      index: 1,
      action: 'preview',
    })
  })

  it('adapts index: 0 for single-image previewImage options', async () => {
    const anchorClick = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    const resolveUrl = vi.fn(async ({ index, action }) => `https://service.example/${action}-${index}.jpg`)
    const beforeDownload = vi.fn(async ({ index }) => index === 0)
    const onDownload = vi.fn()

    const handle = previewImage({
      src: 'https://raw.example/single.jpg',
      showToolbar: true,
      actionsLayout: ['download'],
      resolveUrl,
      beforeDownload,
      onDownload,
    })
    await flushPromises()

    expect(resolveUrl).toHaveBeenCalledWith({
      src: 'https://raw.example/single.jpg',
      index: 0,
      action: 'preview',
    })
    const btn = document.body.querySelector<HTMLButtonElement>('[data-image-preview-action="download"]')!
    btn.click()
    await flushPromises()

    expect(resolveUrl).toHaveBeenLastCalledWith({
      src: 'https://service.example/preview-0.jpg',
      index: 0,
      action: 'download',
    })

    expect(beforeDownload).toHaveBeenCalledWith({
      url: 'https://service.example/download-0.jpg',
      index: 0,
    })
    expect(anchorClick).toHaveBeenCalledTimes(1)
    expect(onDownload).toHaveBeenCalledWith({
      url: 'https://service.example/download-0.jpg',
      index: 0,
    })
    handle?.close()
  })
})
