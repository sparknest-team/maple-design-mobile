import { withInstall } from '../utils/components'
import NoticeBarSource from './NoticeBar.vue'
import { props as noticeBarProps, noticeBarStatuses, noticeBarVariants } from './props'

const NoticeBar = withInstall(NoticeBarSource)

export { noticeBarProps, noticeBarStatuses, noticeBarVariants }
export type { NoticeBarStatus, NoticeBarVariant } from './props'

export type NoticeBarInstance = InstanceType<typeof NoticeBar>
export const _NoticeBarComponent: typeof NoticeBar = NoticeBar

export default NoticeBar
export type NoticeBarProps = import('../_utils/public-props').CompatiblePublicProps<typeof import('./props').props>
