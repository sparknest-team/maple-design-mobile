import { computed, onBeforeUnmount, onDeactivated, onMounted, ref, type ComputedRef, type ShallowRef } from 'vue'
import type { MapInstance as CoreMapInstance } from '@sparknest/map-core'
import { DEFAULT_SEARCH_DELAY } from '../core/config'
import { createLatestTask } from '../core/task-runner'
import {
  createDirectCoordinateSuggestion,
  hasMissingScopedFields,
  isDirectCoordinateSuggestion,
  mapPoiItemsToSuggestions,
  mergeScopedPoiFields,
  normalizeSearchSuggestions,
  parseLngLatQuery,
  readCoordinates,
  transformPoiToAlias,
} from '../core/value-model'
import type { MapGeocoderHandler, MapPoiKey, MapSearchLoader, MapStatus, MapSuggestion, MapValue } from '../types'

export interface UseMapSearchOptions {
  alias: ComputedRef<Record<MapPoiKey, string>>
  scope: ComputedRef<MapPoiKey[]>
  mapInstance: ShallowRef<CoreMapInstance | undefined>
  mapStatus: { value: MapStatus }
  hasEngineSource: ComputedRef<boolean>
  isDisabled: () => boolean
  getSearchDelay: () => number | undefined
  getSearchHandler: () => MapSearchLoader | undefined
  getGeocoder: () => MapGeocoderHandler | undefined
  getDraft: () => MapValue
  getCameraCenter: () => [number, number]
  isAlive: () => boolean
  panMapTo: (lng: number, lat: number) => void
  reverseGeocodePoint: (lng: number, lat: number) => Promise<MapValue | undefined>
  commitUserValue: (nextDraft: MapValue) => void
  onSearchEmit: (query: string) => void
  onError: (error: unknown) => void
}

export function useMapSearch(options: UseMapSearchOptions) {
  const searchRootRef = ref<HTMLElement>()
  const searchQuery = ref('')
  const suggestions = ref<MapSuggestion[]>([])
  const activeSuggestionIndex = ref(-1)
  const dropdownOpen = ref(false)
  const searchExecuted = ref(false)
  const isSearching = ref(false)
  let pendingSearchQuery = ''
  const task = createLatestTask()

  const closeDropdown = () => {
    dropdownOpen.value = false
    activeSuggestionIndex.value = -1
  }

  const resetResults = () => {
    suggestions.value = []
    activeSuggestionIndex.value = -1
    searchExecuted.value = false
  }

  const runSearch = async (rawQuery: string, signal: AbortSignal, isCurrent: () => boolean) => {
    const query = rawQuery.trim()
    if (!query) {
      resetResults()
      return
    }
    const parsedCoords = parseLngLatQuery(query)
    if (parsedCoords) {
      suggestions.value = [createDirectCoordinateSuggestion(parsedCoords)]
      activeSuggestionIndex.value = 0
      searchExecuted.value = true
      dropdownOpen.value = true
      return
    }

    const customHandler = options.getSearchHandler()
    const map = options.mapInstance.value
    if (!customHandler && !map) {
      if (options.hasEngineSource.value) {
        pendingSearchQuery = query
      }
      return
    }
    pendingSearchQuery = ''

    const currentCenter = readCoordinates(options.getDraft(), options.alias.value) ?? options.getCameraCenter()
    if (customHandler) {
      const list = await customHandler(query, { signal, center: currentCenter })
      if (!options.isAlive() || !isCurrent()) {
        return
      }
      suggestions.value = normalizeSearchSuggestions(list)
    } else if (map) {
      const resp = await map.search(query, { signal })
      if (!options.isAlive() || !isCurrent()) {
        return
      }
      suggestions.value = mapPoiItemsToSuggestions(resp.items)
    }
    activeSuggestionIndex.value = -1
    searchExecuted.value = true
    dropdownOpen.value = true
  }

  const searchHooks = {
    onStart: () => {
      isSearching.value = true
    },
    onError: (error: unknown) => {
      if (!options.isAlive()) {
        return
      }
      suggestions.value = []
      activeSuggestionIndex.value = -1
      searchExecuted.value = true
      dropdownOpen.value = true
      options.onError(error)
    },
    onFinally: () => {
      isSearching.value = false
    },
  }

  const flushPendingSearch = () => {
    if (!pendingSearchQuery) {
      return
    }
    const queued = pendingSearchQuery
    pendingSearchQuery = ''
    void task.run(({ signal, isCurrent }) => runSearch(queued, signal, isCurrent), searchHooks)
  }

  const handleSearchInput = (nextValue: string | null) => {
    if (options.isDisabled()) {
      return
    }
    const text = nextValue ?? ''
    searchQuery.value = text
    options.onSearchEmit(text)
    if (!text.trim()) {
      task.cancel(true)
      pendingSearchQuery = ''
      resetResults()
      closeDropdown()
      return
    }
    const delay = Math.max(0, options.getSearchDelay() ?? DEFAULT_SEARCH_DELAY)
    task.schedule(delay, ({ signal, isCurrent }) => runSearch(text, signal, isCurrent), searchHooks)
  }

  const selectSuggestion = async (item: MapSuggestion) => {
    if (options.isDisabled()) {
      return
    }
    closeDropdown()
    if (item.name) {
      searchQuery.value = item.name
    }
    const isDirectCoord = isDirectCoordinateSuggestion(item)
    const map = options.mapInstance.value
    const alias = options.alias.value
    const scope = options.scope.value

    await task.run(
      async ({ isCurrent }) => {
        let effective = item
        if (item.needsDetail && map) {
          const full = await map.resolvePoiDetail({
            id: item.id,
            name: item.name ?? '',
            address: item.address ?? '',
            needsDetail: true,
            raw: item.raw,
          })
          if (!options.isAlive() || !isCurrent()) {
            return
          }
          effective = {
            ...item,
            ...full,
            longitude: full.location?.lng ?? item.longitude,
            latitude: full.location?.lat ?? item.latitude,
          }
        }
        let candidate: MapValue = isDirectCoord
          ? {
              [alias.longitude]: Number(effective.longitude),
              [alias.latitude]: Number(effective.latitude),
            }
          : transformPoiToAlias(effective, alias)
        const coords = readCoordinates(candidate, alias)
        if (coords) {
          options.panMapTo(coords[0], coords[1])
          if ((isDirectCoord || hasMissingScopedFields(candidate, scope, alias)) && (options.getGeocoder() || map)) {
            const resolved = await options.reverseGeocodePoint(coords[0], coords[1])
            if (!options.isAlive() || !isCurrent()) {
              return
            }
            if (resolved) {
              candidate = mergeScopedPoiFields({
                target: candidate,
                origin: resolved,
                scope,
                alias,
                exclude: ['longitude', 'latitude'],
                onlyMissing: !isDirectCoord,
              })
            }
          }
        } else {
          candidate = mergeScopedPoiFields({ target: options.getDraft(), origin: candidate, scope, alias })
        }
        options.commitUserValue(candidate)
      },
      {
        onError: (error) => {
          if (options.isAlive()) {
            options.onError(error)
          }
        },
      },
    )
  }

  const handleSearchKeydown = (event: KeyboardEvent) => {
    if (event.isComposing) {
      return
    }
    if (event.key === 'Escape') {
      if (dropdownOpen.value) {
        event.preventDefault()
        event.stopPropagation()
        closeDropdown()
      }
      return
    }
    if (!dropdownOpen.value || suggestions.value.length === 0) {
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      activeSuggestionIndex.value = (activeSuggestionIndex.value + 1) % suggestions.value.length
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      activeSuggestionIndex.value =
        activeSuggestionIndex.value <= 0 ? suggestions.value.length - 1 : activeSuggestionIndex.value - 1
    } else if (event.key === 'Enter') {
      const target = suggestions.value[activeSuggestionIndex.value >= 0 ? activeSuggestionIndex.value : 0]
      if (target) {
        event.preventDefault()
        void selectSuggestion(target)
      }
    }
  }

  const handleOutsidePointerDown = (event: PointerEvent) => {
    if (!dropdownOpen.value) {
      return
    }
    const root = searchRootRef.value
    if (root && event.target instanceof Node && !root.contains(event.target)) {
      closeDropdown()
    }
  }

  onMounted(() => {
    if (typeof document !== 'undefined') {
      document.addEventListener('pointerdown', handleOutsidePointerDown, true)
    }
  })

  onDeactivated(() => {
    task.cancel(false)
    isSearching.value = false
    closeDropdown()
  })

  onBeforeUnmount(() => {
    if (typeof document !== 'undefined') {
      document.removeEventListener('pointerdown', handleOutsidePointerDown, true)
    }
    task.cancel(false)
  })

  const canSearch = computed(() => {
    if (options.isDisabled()) {
      return false
    }
    if (typeof options.getSearchHandler() === 'function' || typeof options.getGeocoder() === 'function') {
      return true
    }
    return options.hasEngineSource.value
      ? options.mapStatus.value.phase !== 'error'
      : options.mapStatus.value.phase === 'ready'
  })

  return {
    searchRootRef,
    searchQuery,
    suggestions,
    activeSuggestionIndex,
    dropdownOpen,
    searchExecuted,
    isSearching,
    canSearch,
    closeDropdown,
    flushPendingSearch,
    handleSearchInput,
    selectSuggestion,
    handleSearchKeydown,
  }
}
