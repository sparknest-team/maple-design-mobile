import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('../../', import.meta.url)))

const topics = [
  {
    id: 'utilities',
    zh: 'packages/ui/src/utilities/docs/zh-CN.md',
    en: 'packages/ui/src/utilities/docs/en-US.md',
    minTables: 2,
  },
  { id: 'color', zh: 'packages/ui/src/color/docs/zh-CN.md', en: 'packages/ui/src/color/docs/en-US.md', minTables: 1 },
  {
    id: 'atomic-css',
    zh: 'packages/ui/src/atomic-css/docs/zh-CN.md',
    en: 'packages/ui/src/atomic-css/docs/en-US.md',
    minTables: 1,
  },
  {
    id: 'atomic-usage',
    zh: 'packages/ui/src/atomic-usage/docs/zh-CN.md',
    en: 'packages/ui/src/atomic-usage/docs/en-US.md',
    minTables: 11,
  },
  {
    id: 'palette',
    zh: 'packages/ui/src/palette/docs/zh-CN.md',
    en: 'packages/ui/src/palette/docs/en-US.md',
    minTables: 0,
  },
  {
    id: 'typography',
    zh: 'packages/ui/src/typography/docs/zh-CN.md',
    en: 'packages/ui/src/typography/docs/en-US.md',
    minTables: 0,
  },
  {
    id: 'elevation',
    zh: 'packages/ui/src/style/docs/zh-CN.md',
    en: 'packages/ui/src/style/docs/en-US.md',
    minTables: 0,
  },
]

const bannedPatterns = [
  /style\/theme\/css-variables/,
  /\bmp-(?:text|fill|color-border)-[1-4]\b/,
  /--mp-color-(?:text|fill|border)-/,
  /mp-content-primary…4/,
]

const canonicalAtomicUsageZh = [
  '### 布局 Layout',
  '### 定位 Position',
  '### 间距 Spacing',
  '### 尺寸 Size',
  '### 溢出 Overflow',
  '### 排版 Typography',
  '### 颜色 Color',
  '### 边框 Border',
  '### 圆角 Rounded',
  '### 状态与断点 Variants',
  '### 其他能力索引',
]

const canonicalAtomicUsageEn = [
  '### Layout',
  '### Position',
  '### Spacing',
  '### Size',
  '### Overflow',
  '### Typography',
  '### Color',
  '### Border',
  '### Rounded',
  '### Variants',
  '### Related Guides',
]

function countTables(markdown) {
  return (markdown.match(/^\|[-:\s|]+\|\s*$/gm) || []).length
}

for (const topic of topics) {
  const zhFile = resolve(root, topic.zh)
  const enFile = resolve(root, topic.en)
  assert.ok(existsSync(zhFile), `Missing zh-CN guide: ${topic.zh}`)
  assert.ok(existsSync(enFile), `Missing en-US guide: ${topic.en}`)

  const zh = readFileSync(zhFile, 'utf8')
  const en = readFileSync(enFile, 'utf8')

  assert.ok(!/[\u4e00-\u9fff]/.test(en), `${topic.en} must not contain Chinese characters`)
  assert.ok(countTables(zh) >= topic.minTables, `${topic.zh} expected >= ${topic.minTables} tables`)
  assert.ok(countTables(en) >= topic.minTables, `${topic.en} expected >= ${topic.minTables} tables`)

  for (const pattern of bannedPatterns) {
    assert.ok(!pattern.test(zh), `${topic.zh} matched banned legacy pattern ${pattern}`)
    assert.ok(!pattern.test(en), `${topic.en} matched banned legacy pattern ${pattern}`)
  }

  if (topic.id === 'atomic-css') {
    for (const [label, content] of [
      [topic.zh, zh],
      [topic.en, en],
    ]) {
      assert.match(content, /virtual:uno\.css/, `${label} must document virtual:uno.css entry import`)
      assert.match(content, /unocss\/vite/, `${label} must document Vite UnoCSS plugin config`)
      assert.match(content, /tailwindVersion:\s*4/, `${label} must document Tailwind v4 preset config`)
    }
  }

  if (topic.id === 'atomic-usage') {
    for (const heading of canonicalAtomicUsageZh) {
      assert.ok(zh.includes(heading), `${topic.zh} missing canonical section "${heading}"`)
    }
    for (const heading of canonicalAtomicUsageEn) {
      assert.ok(en.includes(heading), `${topic.en} missing canonical section "${heading}"`)
    }
  }
}

console.log(`Verified Maple Vue style & atomic CSS guide parity (${topics.length} bilingual topics).`)
