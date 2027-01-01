import { defineComponent, h, KeepAlive, nextTick, ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Tabs, { TabPane, type TabsName, type TabsProps } from '..'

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

afterEach(() => {
  wrappers.splice(0).forEach((w) => w.unmount())
})

function mountTabs(props: Record<string, unknown> = {}) {
  const wrapper = mount(Tabs, {
    props,
    slots: {
      default: () => [
        h(TabPane, { name: 'a', title: 'Tab A' }, () => 'Panel A'),
        h(TabPane, { name: 'b', title: 'Tab B' }, () => 'Panel B'),
        h(TabPane, { name: 'c', title: 'Tab C' }, () => 'Panel C'),
      ],
    },
  })
  wrappers.push(wrapper)
  return wrapper
}

describe('Tabs beforeChange guard', () => {
  it('supports synchronous allow, veto, and thrown error with (name, previousName)', async () => {
    const calls: Array<[TabsName, TabsName | undefined]> = []
    let mode: 'veto' | 'throw' | 'allow' = 'veto'
    const beforeChange: TabsProps['beforeChange'] = (name, previousName) => {
      calls.push([name, previousName])
      if (mode === 'veto') {
        return false
      }
      if (mode === 'throw') {
        throw new Error('sync guard error')
      }
      return true
    }

    const wrapper = mountTabs({ defaultValue: 'a', beforeChange })
    const tabs = wrapper.findAll('[role="tab"]')

    await tabs[1].trigger('click')
    expect(calls).toEqual([['b', 'a']])
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(tabs[0].attributes('aria-selected')).toBe('true')

    mode = 'throw'
    await tabs[1].trigger('click')
    expect(wrapper.emitted('change')).toBeUndefined()
    expect(tabs[0].attributes('aria-selected')).toBe('true')

    mode = 'allow'
    await tabs[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toEqual([['b']])
    expect(wrapper.emitted('change')).toEqual([['b']])
    expect(tabs[1].attributes('aria-selected')).toBe('true')
  })

  it('sets aria-busy during async guard, ignores duplicate target clicks, and supersedes older requests', async () => {
    const gateB = deferred<boolean>()
    const gateC = deferred<boolean>()
    const beforeChange = vi.fn((name: TabsName) => (name === 'b' ? gateB.promise : gateC.promise))

    const wrapper = mountTabs({ defaultValue: 'a', beforeChange })
    const tabs = wrapper.findAll('[role="tab"]')

    await tabs[1].trigger('click')
    await tabs[1].trigger('click') // duplicate target 'b' ignored
    expect(beforeChange).toHaveBeenCalledTimes(1)
    expect(beforeChange).toHaveBeenCalledWith('b', 'a')
    expect(wrapper.attributes('aria-busy')).toBe('true')

    // Newer target 'c' supersedes pending 'b'
    await tabs[2].trigger('click')
    expect(beforeChange).toHaveBeenCalledTimes(2)
    expect(beforeChange).toHaveBeenLastCalledWith('c', 'a')

    // Resolving superseded 'b' must not switch to 'b' or clear aria-busy for 'c'
    gateB.resolve(true)
    await flushPromises()
    expect(tabs[0].attributes('aria-selected')).toBe('true')
    expect(wrapper.attributes('aria-busy')).toBe('true')

    gateC.resolve(true)
    await flushPromises()
    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    expect(tabs[2].attributes('aria-selected')).toBe('true')
    expect(wrapper.emitted('change')).toEqual([['c']])
  })

  it('aborts switch without emitting change on async false or rejection, and cancels on modelValue update or KeepAlive deactivation', async () => {
    const gate1 = deferred<boolean>()
    const gate2 = deferred<boolean>()
    const gate3 = deferred<boolean>()
    let step = 0
    const beforeChange = vi.fn(() => {
      step++
      return step === 1 ? gate1.promise : step === 2 ? gate2.promise : gate3.promise
    })

    const wrapper = mountTabs({ modelValue: 'a', beforeChange })
    const tabs = wrapper.findAll('[role="tab"]')

    // 1. Async rejection aborts cleanly
    await tabs[1].trigger('click')
    expect(wrapper.attributes('aria-busy')).toBe('true')
    gate1.reject(new Error('network denied'))
    await flushPromises()
    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()

    // 2. External modelValue update cancels in-flight guard
    await tabs[1].trigger('click')
    expect(wrapper.attributes('aria-busy')).toBe('true')
    await wrapper.setProps({ modelValue: 'c' })
    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    gate2.resolve(true)
    await flushPromises()
    expect(wrapper.emitted('change')).toBeUndefined()

    // 3. KeepAlive deactivation cancels in-flight guard
    const alive = ref(true)
    const gateAlive = deferred<boolean>()
    const onChange = vi.fn()
    const Child = defineComponent({
      setup: () => () =>
        h(Tabs, { defaultValue: 'a', beforeChange: () => gateAlive.promise, onChange }, () => [
          h(TabPane, { name: 'a', title: 'A' }, () => 'A'),
          h(TabPane, { name: 'b', title: 'B' }, () => 'B'),
        ]),
    })
    const host = mount({ render: () => h(KeepAlive, null, () => (alive.value ? h(Child) : null)) })
    wrappers.push(host)

    await host.findAll('[role="tab"]')[1].trigger('click')
    expect(host.find('.mp-tabs').attributes('aria-busy')).toBe('true')
    alive.value = false
    await nextTick()
    gateAlive.resolve(true)
    await flushPromises()
    expect(onChange).not.toHaveBeenCalled()
  })
})
