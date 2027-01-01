import enUS from './en-US'
import faIR from './fa-IR'
import jaJP from './ja-JP'
import { add, currentMessage, defaultLocaleReady, merge, messages, t, use, useLocale } from './state'
import type { Message } from './types'
import zhCN from './zh-CN'
import zhHK from './zh-HK'
import zhTW from './zh-TW'

export type { Message } from './types'

add('zh-CN', zhCN)
use('zh-CN')
defaultLocaleReady.value = true

export { zhCN, enUS, zhTW, zhHK, faIR, jaJP, messages, currentMessage, add, use, merge, t, useLocale }

type LocaleAPI = {
  zhCN: typeof zhCN
  enUS: typeof enUS
  zhTW: typeof zhTW
  zhHK: typeof zhHK
  faIR: typeof faIR
  jaJP: typeof jaJP
  messages: typeof messages
  currentMessage: typeof currentMessage
  add: typeof add
  use: typeof use
  merge: typeof merge
  t: typeof t
  useLocale: typeof useLocale
}

export const _LocaleComponent: LocaleAPI = {
  zhCN,
  enUS,
  zhTW,
  zhHK,
  faIR,
  jaJP,
  messages,
  currentMessage,
  add,
  use,
  merge,
  t,
  useLocale,
}

const defaultLocale: LocaleAPI = {
  zhCN,
  enUS,
  zhTW,
  zhHK,
  faIR,
  jaJP,
  messages,
  currentMessage,
  add,
  use,
  merge,
  t,
  useLocale,
}

export default defaultLocale
