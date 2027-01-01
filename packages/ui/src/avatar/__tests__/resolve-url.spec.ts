import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Avatar } from '..'

const wrappers: Array<{ unmount(): void }> = []

afterEach(() => {
  wrappers.splice(0).forEach((w) => w.unmount())
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Avatar resolveUrl', () => {
  it('resolves missing imageUrl via resolveUrl while showing loading state, and respects lazy IntersectionObserver', async () => {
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

    const onLoad = vi.fn()
    const resolveUrl = vi.fn(async (ctx) => {
      expect(ctx).toEqual({ src: undefined })
      return 'https://signed.example/avatar.png'
    })

    const wrapper = mount(Avatar, {
      props: { lazy: true, alt: 'Ada', resolveUrl, onLoad },
    })
    wrappers.push(wrapper)

    expect(wrapper.find('.mp-avatar__image').exists()).toBe(true)
    expect(wrapper.find('img').exists()).toBe(false)
    expect(resolveUrl).not.toHaveBeenCalled()

    callbacks[0](
      [{ isIntersecting: true, intersectionRatio: 1 } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    )
    await flushPromises()

    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(wrapper.get('img').attributes('src')).toBe('https://signed.example/avatar.png')
    await wrapper.get('img').trigger('load')
    expect(onLoad).toHaveBeenCalledTimes(1)
  })

  it('emits error and renders error fallback when initial resolveUrl rejects or returns empty', async () => {
    const onError = vi.fn()
    const wrapper = mount(Avatar, {
      props: {
        alt: 'Grace',
        resolveUrl: async () => undefined,
        onError,
      },
    })
    wrappers.push(wrapper)
    await flushPromises()

    expect(onError).toHaveBeenCalledTimes(1)
    expect(wrapper.get('[role="img"]').attributes('aria-label')).toBe('Grace')
  })

  it('renders initial imageUrl directly and retries once on 403 error before falling back to error state', async () => {
    const onError = vi.fn()
    const resolveUrl = vi.fn(async ({ src }) =>
      src === 'https://expired.example/u1.png' ? 'https://fresh.example/u1.png' : 'https://fresh.example/u1.png',
    )

    const wrapper = mount(Avatar, {
      props: {
        imageUrl: 'https://expired.example/u1.png',
        alt: 'Linus',
        resolveUrl,
        onError,
      },
    })
    wrappers.push(wrapper)

    // Zero initial resolveUrl call when imageUrl is already present
    expect(resolveUrl).not.toHaveBeenCalled()
    expect(wrapper.get('img').attributes('src')).toBe('https://expired.example/u1.png')

    // First error triggers single refresh without emitting error
    await wrapper.get('img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(resolveUrl).toHaveBeenCalledWith({ src: 'https://expired.example/u1.png' })
    expect(onError).not.toHaveBeenCalled()
    expect(wrapper.get('img').attributes('src')).toBe('https://fresh.example/u1.png')

    // Second error does not retry again; falls back to error state and emits error
    await wrapper.get('img').trigger('error')
    await flushPromises()
    expect(resolveUrl).toHaveBeenCalledTimes(1)
    expect(onError).toHaveBeenCalledTimes(1)
  })
})
