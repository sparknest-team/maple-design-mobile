import type { WithNativeFieldAttributes } from '../input/native-attrs'
import { withInstall } from '../utils/components'
import { searchProps, searchShapes } from './props'
import SearchSource from './Search.vue'

const Search = withInstall(SearchSource as WithNativeFieldAttributes<typeof SearchSource>)

export { Search, searchProps, searchShapes }
export type { SearchEditMode, SearchActionType, SearchField, SearchProps, SearchShape } from './props'
export type { SearchResult } from './result'

export type SearchInstance = InstanceType<typeof Search>
export const _SearchComponent: typeof Search = Search

export default Search

export type { SearchEmits, SearchSlots, SearchExpose } from './types'
