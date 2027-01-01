import type { CSSProperties, PropType } from 'vue'
import type { AdcodeResolver, CoordinateSystem, Locator, MapLoaderOptions, MapProvider } from '@sparknest/map-core'
import { fieldPresentationProps } from '../_components/field-presentation/props'
import { fieldLoadingProps } from '../field-decorator/props'
import { selectProps } from '../select/props'
import { emptyValueProp } from '../utils/empty-value'
import { popupContainerProp } from '../utils/popup-container'
import { DEFAULT_MAP_ZOOM, DEFAULT_SEARCH_DELAY } from './core/config'
import { DEFAULT_POI_SCOPE } from './core/value-model'
import type {
  MapControlsConfig,
  MapFieldNames,
  MapGeocoderHandler,
  MapPoiKey,
  MapSearchLoader,
  MapSelectPopupProps,
  MapValue,
  MapVendor,
} from './types'

export const mapSharedOptionalProps = {
  vendor: {
    type: String as PropType<MapVendor>,
    default: undefined,
  },
  provider: {
    type: Object as PropType<MapProvider>,
    default: undefined,
  },
  apiKey: {
    type: String,
    default: undefined,
  },
  securityJsCode: {
    type: String,
    default: undefined,
  },
  serviceHost: {
    type: String,
    default: undefined,
  },
  mapId: {
    type: String,
    default: undefined,
  },
  sdkUrl: {
    type: String,
    default: undefined,
  },
  plugins: {
    type: Array as PropType<string[]>,
    default: undefined,
  },
  language: {
    type: String,
    default: undefined,
  },
  region: {
    type: String,
    default: undefined,
  },
  coordinateType: {
    type: String as PropType<CoordinateSystem>,
    default: undefined,
  },
  adcodeResolver: {
    type: Function as PropType<AdcodeResolver>,
    default: undefined,
  },
  locator: {
    type: Function as PropType<Locator>,
    default: undefined,
  },
  loader: {
    type: Object as PropType<MapLoaderOptions>,
    default: undefined,
  },
  search: {
    type: Function as PropType<MapSearchLoader>,
    default: undefined,
  },
  geocoder: {
    type: Function as PropType<MapGeocoderHandler>,
    default: undefined,
  },
  modelValue: {
    type: Object as PropType<MapValue | null>,
    default: undefined,
  },
  defaultValue: {
    type: Object as PropType<MapValue | null>,
    default: undefined,
  },
  fields: {
    type: Array as PropType<readonly MapPoiKey[]>,
    default: undefined,
  },
  fieldNames: {
    type: Object as PropType<MapFieldNames>,
    default: undefined,
  },
  center: {
    type: Array as unknown as PropType<[number, number]>,
    default: undefined,
  },
  zoom: {
    type: Number,
    default: undefined,
  },
  searchDelay: {
    type: Number,
    default: undefined,
  },
  searchable: {
    type: Boolean,
    default: undefined,
  },
  showName: {
    type: Boolean,
    default: undefined,
  },
  controls: {
    type: [Boolean, Object] as PropType<boolean | MapControlsConfig>,
    default: undefined,
  },
  showEditButton: {
    type: Boolean,
    default: undefined,
  },
  showTips: {
    type: Boolean,
    default: undefined,
  },
  disabled: {
    type: Boolean,
    default: undefined,
  },
  readonly: {
    type: Boolean,
    default: undefined,
  },
  popupContainer: popupContainerProp,
}

export const mapProps = {
  ...mapSharedOptionalProps,
  vendor: {
    type: String as PropType<MapVendor>,
    default: 'amap',
  },
  fields: {
    type: Array as PropType<readonly MapPoiKey[]>,
    default: () => [...DEFAULT_POI_SCOPE],
  },
  zoom: {
    type: Number,
    default: DEFAULT_MAP_ZOOM,
  },
  searchDelay: {
    type: Number,
    default: DEFAULT_SEARCH_DELAY,
  },
  searchable: {
    type: Boolean,
    default: true,
  },
  showName: {
    type: Boolean,
    default: true,
  },
  showEditButton: {
    type: Boolean,
    default: false,
  },
  showTips: {
    type: Boolean,
    default: true,
  },
}

export const mapSelectProps = {
  ...mapSharedOptionalProps,
  ...fieldLoadingProps,
  ...fieldPresentationProps,
  emptyValue: emptyValueProp<MapValue | null>(),
  size: selectProps.size,
  variant: selectProps.variant,
  status: selectProps.status,
  name: {
    type: String,
    default: undefined,
  },
  placeholder: {
    type: String,
    default: undefined,
  },
  clearable: {
    type: Boolean,
    default: false,
  },
  mapStyle: {
    type: Object as PropType<CSSProperties>,
    default: () => ({ height: '56vh' }),
  },
  popupProps: {
    type: Object as PropType<MapSelectPopupProps>,
    default: undefined,
  },
}

export type { MapFieldNames, MapPoiKey, MapSelectPopupProps } from './types'
export type MapProps = import('../_utils/public-props').CompatiblePublicProps<typeof mapProps>
export type MapSelectProps = import('../_utils/public-props').CompatiblePublicProps<typeof mapSelectProps>
