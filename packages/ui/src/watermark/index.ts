import { withInstall } from '../utils/components'
import { watermarkProps } from './props'
import _WatermarkSource from './watermark'

const _Watermark = withInstall(_WatermarkSource)

export type WatermarkInstance = InstanceType<typeof _Watermark> & import('./types').WatermarkExpose
export type WatermarkProps = import('../_utils/public-props').CompatiblePublicProps<
  typeof import('./props').watermarkProps
>
export type { WatermarkError, WatermarkExpose, WatermarkFont } from './types'
export { watermarkProps }
export const _WatermarkComponent: typeof _Watermark = _Watermark
export default _Watermark
