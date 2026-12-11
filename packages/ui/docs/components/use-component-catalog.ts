import { onMounted, ref } from 'vue'
import catalogUrl from './component-catalog.json?url'

export interface CatalogEvidence {
  library: string
  name: string
  title?: string
  file?: string
  url: string
}

export interface CatalogExample {
  source: string
  title: string
  anchor: string
  enTitle?: string
  enAnchor?: string
}

export interface CatalogFeaturePoint {
  id: string
  label: string
  status: string
  demos: CatalogExample[]
  documentation?: string
  evidence: CatalogEvidence[]
}

export interface CatalogReference {
  library: string
  name: string
  type: string
  relation: string
  exampleCount: number
  topics: string[]
  url: string
  samples: Array<{ title: string; file: string; url: string }>
}

export interface CatalogComponent {
  id: string
  name: string
  group: string
  route: string
  feature: string
  members: string[]
  topics: string[]
  demos: CatalogExample[]
  coreStrengths?: Array<{ id: string; title: string; anchor: string }>
  featurePoints: CatalogFeaturePoint[]
  references: CatalogReference[]
}

export interface ComponentCatalogData {
  improvements: Array<{
    id: string
    group: string
    title: string
    kind: string
    priority: string
    reason: string
    acceptance: string
    evidence: CatalogEvidence[]
  }>
  groups: Array<{ id: string; label: string; en?: string }>
  libraries: Array<{ id: string; name: string; type?: string }>
  components: CatalogComponent[]
}

const emptyCatalog: ComponentCatalogData = {
  improvements: [],
  groups: [],
  libraries: [],
  components: [],
}

let cachedCatalog: ComponentCatalogData | null = null
let inflight: Promise<ComponentCatalogData> | null = null

async function fetchCatalog(): Promise<ComponentCatalogData> {
  if (cachedCatalog) {
    return cachedCatalog
  }
  if (!inflight) {
    inflight = fetch(catalogUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load component catalog: ${response.status}`)
        }
        return response.json() as Promise<ComponentCatalogData>
      })
      .then((data) => {
        cachedCatalog = data
        return data
      })
      .catch((error) => {
        inflight = null
        throw error
      })
  }
  return inflight
}

export function useComponentCatalog() {
  const catalog = ref<ComponentCatalogData>(cachedCatalog ?? emptyCatalog)
  const loading = ref(!cachedCatalog)

  onMounted(() => {
    if (cachedCatalog) {
      catalog.value = cachedCatalog
      loading.value = false
      return
    }
    void fetchCatalog()
      .then((data) => {
        catalog.value = data
      })
      .catch(() => {
        /* keep empty fallback on transient fetch error */
      })
      .finally(() => {
        loading.value = false
      })
  })

  return { catalog, loading }
}
