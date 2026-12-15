import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveMobileRouterPath } from '../../packages/ui/docs/site/mobile-frame-path.ts'

test('resolveMobileRouterPath strips deployed base URL prefix before router navigation', () => {
  assert.equal(resolveMobileRouterPath('/vue/zh-CN/components/button/', '/vue/'), '/zh-CN/components/button/')
  assert.equal(
    resolveMobileRouterPath('/vue/zh-CN/components/form/?tab=1#formitem-props', '/vue/'),
    '/zh-CN/components/form/?tab=1#formitem-props',
  )
  assert.equal(resolveMobileRouterPath('/vue/en-US/components/section/', '/vue/'), '/en-US/components/section/')
  assert.equal(resolveMobileRouterPath('/vue/', '/vue/'), '/')
  assert.equal(resolveMobileRouterPath('/vue', '/vue/'), '/')
  assert.equal(resolveMobileRouterPath('/vue?language=en-US', '/vue/'), '/?language=en-US')
  assert.equal(resolveMobileRouterPath('/vue#top', '/vue/'), '/#top')
})

test('resolveMobileRouterPath preserves already-relative paths, root base, and non-matching prefixes', () => {
  assert.equal(resolveMobileRouterPath('/zh-CN/components/button/', '/vue/'), '/zh-CN/components/button/')
  assert.equal(resolveMobileRouterPath('/zh-CN/components/button/', '/'), '/zh-CN/components/button/')
  assert.equal(
    resolveMobileRouterPath('/vue-next/zh-CN/components/button/', '/vue/'),
    '/vue-next/zh-CN/components/button/',
  )
})

test('resolveMobileRouterPath rejects invalid or protocol-relative paths', () => {
  assert.equal(resolveMobileRouterPath(undefined, '/vue/'), null)
  assert.equal(resolveMobileRouterPath('', '/vue/'), null)
  assert.equal(resolveMobileRouterPath('zh-CN/components/button/', '/vue/'), null)
  assert.equal(resolveMobileRouterPath('https://example.com/vue/zh-CN/', '/vue/'), null)
  assert.equal(resolveMobileRouterPath('//evil.example/path', '/vue/'), null)
  assert.equal(resolveMobileRouterPath('/vue//evil.example/path', '/vue/'), null)
})
