import { computed, type ComputedRef } from 'vue'
import { injectLocaleProvider } from '../locale-provider/provide'
import { currentMessage, defaultLocaleReady, t as globalTranslate } from './state'

const own = Object.prototype.hasOwnProperty

export interface LocaleRuntime {
  language: ComputedRef<string>
  message: <T = any>(key: string, fallback?: T) => T | undefined
  t: (key: string, fallback?: string) => string
}

export function useLocaleMessage() {
  const { t: local } = injectLocaleProvider()
  return <T = string>(key: string, initial?: T, fallback?: T): T | undefined => {
    const val = local?.(key) ?? globalTranslate(key)
    return val !== undefined ? (val as T) : defaultLocaleReady.value ? fallback : initial
  }
}

export function useI18n(defaults?: Record<string, any>): LocaleRuntime {
  const { t: local } = injectLocaleProvider()

  function message<T = any>(key: string, fallback?: T): T | undefined {
    const val = local?.(key) ?? globalTranslate(key)
    if (val !== undefined) {
      return val as T
    }
    if (!defaultLocaleReady.value && defaults && own.call(defaults, key)) {
      return defaults[key] as T
    }
    return fallback
  }

  function t(key: string, fallback: string = key): string {
    const val = message(key)
    return typeof val === 'string' ? val : fallback
  }

  const language = computed<string>(() => {
    const scoped = local?.('lang')
    return typeof scoped === 'string' && scoped ? scoped : (currentMessage.value.lang ?? 'zh-CN')
  })

  return {
    language,
    message,
    t,
  }
}
