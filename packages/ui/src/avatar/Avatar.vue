<template>
  <div
    ref="itemRef"
    v-bind="$attrs"
    :role="attrs.role ?? (hasTriggerIcon && !triggerHasControl ? 'button' : undefined)"
    :tabindex="attrs.tabindex ?? (hasTriggerIcon && !triggerHasControl ? 0 : undefined)"
    :aria-label="attrs['aria-label'] ?? props.triggerAriaLabel"
    :class="
      classes(
        n(),
        n(`--${mergedShape}`),
        [props.bordered, n('--bordered')],
        [props.hoverable, n('--hoverable')],
        [hasTriggerIcon, n('--with-trigger')],
      )
    "
    :style="outerStyle"
    @keydown="handleKeydown"
    @click="handleClick"
  >
    <span ref="contentRef" :class="n(showImage ? 'image' : 'text')" :style="contentStyle">
      <template v-if="hasImageSource">
        <slot v-if="hasError" name="error">
          <img v-if="props.error" :src="props.error" role="img" :alt="props.alt" :style="imageStyle" />
          <span
            v-else
            :class="n('image-icon')"
            :role="props.alt ? 'img' : undefined"
            :aria-label="props.alt || undefined"
            :aria-hidden="props.alt ? undefined : true"
            ><ImageErrorIcon aria-hidden="true"
          /></span>
        </slot>
        <template v-else>
          <img
            v-if="activeImageUrl"
            v-show="isLoaded || props.lazy"
            :src="activeImageUrl"
            role="img"
            :alt="props.alt"
            :loading="props.lazy ? 'lazy' : undefined"
            :style="imageStyle"
            @load="handleLoad"
            @error="handleError"
          />
          <template v-if="!isLoaded">
            <img v-if="props.loading" :src="props.loading" role="img" :alt="props.alt" :style="imageStyle" />
            <span v-else :class="n('image-icon')">
              <slot><ImageLoadingIcon /></slot>
            </span>
          </template>
        </template>
      </template>
      <slot v-else />
    </span>
    <span
      v-if="hasTriggerIcon"
      ref="triggerRef"
      :class="n(`trigger-icon-${props.triggerType}`)"
      :style="mergedTriggerIconStyle"
    >
      <slot name="trigger-icon" />
    </span>
  </div>
</template>

<script lang="ts" setup>
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  useAttrs,
  useSlots,
  watch,
  type CSSProperties,
} from 'vue'
import { createNamespace } from '../utils/components'
import { avatarGroupInjectionKey } from './context'
import { ImageErrorIcon, ImageLoadingIcon, toSizeUnit, useElementResize } from './platform'
import { avatarProps } from './props'

defineOptions({ name: createNamespace('avatar').name, inheritAttrs: false })

const props = defineProps(avatarProps)
const emit = defineEmits<{
  click: [event: MouseEvent]
  load: []
  error: []
}>()
const slots = useSlots()
const attrs = useAttrs() as ReturnType<typeof useAttrs> & {
  role?: string
  tabindex?: string | number
  'aria-label'?: string
}
const { n, classes } = createNamespace('avatar')
const group = inject(avatarGroupInjectionKey, undefined)
const itemRef = ref<HTMLElement>()
const contentRef = ref<HTMLElement>()
const triggerRef = ref<HTMLElement>()
const triggerHasControl = ref(true)
const scale = ref(1)
const isLoaded = ref(false)
const hasError = ref(false)
const slottedImage = ref(false)
const resolvedImageUrl = ref<string | undefined>()
let retriedResolve = false
let resolveGeneration = 0
let mounted = false
let unmounted = false
let intersectionObserver: IntersectionObserver | undefined

const mergedShape = computed(() => group?.shape.value ?? props.shape)
const mergedSize = computed(() => group?.size.value ?? props.size)
const mergedAutoFixFontSize = computed(() => group?.autoFixFontSize.value ?? props.autoFixFontSize)
const hasTriggerIcon = computed(() => Boolean(slots['trigger-icon']))
const hasImageSource = computed(() => Boolean(props.imageUrl || props.resolveUrl))
const activeImageUrl = computed(() => resolvedImageUrl.value ?? props.imageUrl)
const showImage = computed(() => hasImageSource.value || slottedImage.value)

const outerStyle = computed<CSSProperties>(() => {
  const style: CSSProperties = {}
  const size = mergedSize.value
  if (size != null && size !== '' && (typeof size !== 'number' || (Number.isFinite(size) && size >= 0))) {
    const unit = toSizeUnit(size)
    style.width = unit
    style.height = unit
    if (typeof size === 'number' || /^-?\d+(\.\d+)?$/.test(String(size))) {
      style.fontSize = `${Number(size) / 2}px`
    }
  }
  if (props.color) {
    style.backgroundColor = props.color
  }
  if (props.borderColor) {
    style.borderColor = props.borderColor
  }
  return style
})

const imageStyle = computed<CSSProperties>(() => ({ objectFit: props.objectFit }))
const contentStyle = computed<CSSProperties>(() =>
  showImage.value || scale.value === 1 ? {} : { transform: `scale(${scale.value})` },
)

const mergedTriggerIconStyle = computed<CSSProperties>(() => {
  const style = { ...(props.triggerIconStyle ?? {}) }
  if (props.triggerType === 'button' && !style.color && props.color) {
    style.color = props.color
  }
  return style
})

function disconnectObserver() {
  intersectionObserver?.disconnect()
  intersectionObserver = undefined
}

function resetImage() {
  resolveGeneration++
  disconnectObserver()
  resolvedImageUrl.value = undefined
  retriedResolve = false
  isLoaded.value = false
  hasError.value = false
}

async function runInitialResolve(gen: number) {
  if (unmounted || gen !== resolveGeneration || props.imageUrl || !props.resolveUrl) {
    return
  }
  try {
    const url = await props.resolveUrl({ src: undefined })
    if (unmounted || gen !== resolveGeneration) {
      return
    }
    if (typeof url === 'string' && url.length > 0) {
      resolvedImageUrl.value = url
      return
    }
  } catch {
    if (unmounted || gen !== resolveGeneration) {
      return
    }
  }
  hasError.value = true
  emit('error')
}

function scheduleInitialResolve() {
  disconnectObserver()
  if (unmounted || props.imageUrl || !props.resolveUrl) {
    return
  }
  const gen = resolveGeneration
  if (props.lazy && typeof IntersectionObserver !== 'undefined' && itemRef.value) {
    intersectionObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting || entry.intersectionRatio > 0)) {
        disconnectObserver()
        void runInitialResolve(gen)
      }
    })
    intersectionObserver.observe(itemRef.value)
    return
  }
  void runInitialResolve(gen)
}

function updateScale() {
  if (!mergedAutoFixFontSize.value || showImage.value) {
    scale.value = 1
    return
  }
  nextTick(() => {
    const avatarWidth = itemRef.value?.offsetWidth ?? 0
    const contentWidth = contentRef.value?.scrollWidth ?? 0
    scale.value = avatarWidth && contentWidth > avatarWidth ? avatarWidth / (contentWidth + 8) : 1
  })
}

function detectTriggerControl() {
  triggerHasControl.value = Boolean(
    triggerRef.value?.querySelector(
      'button, a[href], input, select, textarea, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="link"], [role="switch"], [role="checkbox"], [tabindex]:not([tabindex="-1"])',
    ),
  )
}

function handleKeydown(event: KeyboardEvent) {
  const role = attrs.role ?? (hasTriggerIcon.value && !triggerHasControl.value ? 'button' : undefined)
  if (
    event.defaultPrevented ||
    event.target !== event.currentTarget ||
    role !== 'button' ||
    (event.key !== 'Enter' && event.key !== ' ')
  ) {
    return
  }
  event.preventDefault()
  ;(event.currentTarget as HTMLElement).click()
}

function handleClick(event: MouseEvent) {
  emit('click', event)
}

function handleLoad() {
  isLoaded.value = true
  hasError.value = false
  emit('load')
}

async function handleError() {
  if (props.resolveUrl && !retriedResolve) {
    retriedResolve = true
    const gen = resolveGeneration
    const currentSrc = activeImageUrl.value
    try {
      const nextUrl = await props.resolveUrl({ src: currentSrc })
      if (unmounted || gen !== resolveGeneration) {
        return
      }
      if (typeof nextUrl === 'string' && nextUrl.length > 0 && nextUrl !== currentSrc) {
        isLoaded.value = false
        hasError.value = false
        resolvedImageUrl.value = nextUrl
        return
      }
    } catch {
      if (unmounted || gen !== resolveGeneration) {
        return
      }
    }
  }
  hasError.value = true
  emit('error')
}

function detectSlottedImage() {
  const child = contentRef.value?.firstElementChild
  slottedImage.value = Boolean(child && ['IMG', 'PICTURE'].includes(child.tagName))
}

watch(
  () => [props.imageUrl, props.resolveUrl, props.lazy],
  () => {
    resetImage()
    if (mounted) {
      scheduleInitialResolve()
    }
    updateScale()
  },
)
watch(
  triggerRef,
  (element, _previous, onCleanup) => {
    detectTriggerControl()
    const Observer = element?.ownerDocument.defaultView?.MutationObserver
    if (!element || !Observer) {
      return
    }
    const observer = new Observer(detectTriggerControl)
    observer.observe(element, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['role', 'tabindex', 'href', 'contenteditable'],
    })
    onCleanup(() => observer.disconnect())
  },
  { flush: 'post' },
)
watch([mergedSize, mergedAutoFixFontSize], updateScale)
onUpdated(() => {
  detectTriggerControl()
  detectSlottedImage()
  updateScale()
})
useElementResize(
  () => [itemRef.value],
  () => mergedAutoFixFontSize.value && !showImage.value,
  () => updateScale(),
)
onMounted(() => {
  mounted = true
  scheduleInitialResolve()
  detectTriggerControl()
  detectSlottedImage()
  updateScale()
})
onBeforeUnmount(() => {
  unmounted = true
  resolveGeneration++
  disconnectObserver()
})
</script>
