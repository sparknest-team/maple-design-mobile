import { withInstall } from '../utils/components'
import PopupSource from './Popup.vue'
import { popupProps } from './props'

const Popup = withInstall(PopupSource)

export { popupProps }
export type { PopupPlacement, PopupProps, PopupCloseReason } from './props'

export type PopupInstance = InstanceType<typeof Popup>
export const _PopupComponent: typeof Popup = Popup

export default Popup
