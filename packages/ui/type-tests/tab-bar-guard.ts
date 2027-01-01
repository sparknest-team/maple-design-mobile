import type { TabBarProps } from '@maple-design/ui-vue'
import type { TabBarProps as SubpathProps } from '@maple-design/ui-vue/tab-bar'

type SingleGuard = Exclude<NonNullable<TabBarProps['beforeChange']>, readonly unknown[]>
type SubpathGuard = Exclude<NonNullable<SubpathProps['beforeChange']>, readonly unknown[]>

const guard: SingleGuard = async (value) => value === 'allowed'
const subpath: SubpathGuard = guard
const props: TabBarProps = { beforeChange: [guard, () => 1] }
// @ts-expect-error Guard values are names or indices.
const wrong: SingleGuard = (value: boolean) => value
void [subpath, props, wrong]
