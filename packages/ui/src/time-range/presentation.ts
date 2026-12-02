import { withFieldPresentation } from '../_components/field-presentation/with-field-presentation'
import { timeFieldAdapter } from '../time/field-adapter'
import Base from './TimeRange.vue'
import TimeRangePicker from './TimeRangePicker.vue'

const Presented: typeof Base = withFieldPresentation(Base, timeFieldAdapter(TimeRangePicker, true))

export default Presented
