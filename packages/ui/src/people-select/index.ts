import { withInstall } from '../utils/components'
import _PeopleSelect from './PeopleSelect'
import { peopleSelectProps } from './props'

const PeopleSelect: import('../utils/components').ComponentWithInstall<typeof _PeopleSelect> = withInstall(
  _PeopleSelect,
  Object.assign(_PeopleSelect, {}),
  { components: [_PeopleSelect] },
)

export type PeopleSelectInstance = InstanceType<typeof _PeopleSelect> & import('./types').PeopleSelectExpose
export type { PeopleSelectProps } from './props'

export { peopleSelectProps }
export { PeopleSelect }

export const _PeopleSelectComponent: typeof PeopleSelect = PeopleSelect

export default PeopleSelect

export type {
  PeopleSelectValue,
  PeopleSelectReadSlotProps,
  PeopleSelectSlots,
  PeopleSelectEmits,
  PeopleSelectExpose,
  PeopleSelectOption,
  PeopleSelectAction,
  PeopleSelectFallbackOption,
  PeopleSelectActionSlotProps,
} from './types'
