<template>
  <Overlay
    ref="overlayRef"
    :open="mergedOpen"
    :class="n()"
    :style="wrapperStyles"
    :overlay-closable="overlayClosable"
    :esc-to-close="escToClose"
    :lock-scroll="lockScroll"
    :popup-container="popupContainer"
    :unmount-on-close="false"
    @update:open="mergedOpen = $event"
    @open="$emit('open')"
    @opened="$emit('opened')"
    @close="$emit('close')"
    @closed="$emit('closed')"
    @key-escape="$emit('key-escape')"
  >
    <div
      ref="refWrapper"
      :class="n('stage')"
      data-image-preview-stage
      @wheel="onWheel"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @click="onOverlayClick"
      @dblclick="onDoubleClick"
    >
      <div :class="n('backdrop')" data-image-preview-backdrop />
      <div
        :class="n('image-container')"
        data-image-preview-container
        @load.capture="handlePreviewLoadCapture"
        @error.capture="handlePreviewErrorCapture"
      >
        <slot
          name="image"
          v-bind="{ src: activeSrc, scale, rotate, translateX, translateY, moving, previewedImgProps }"
        >
          <div :class="n('image-frame')">
            <img
              v-bind="previewedImgProps"
              data-image-preview-image
              :src="activeSrc"
              :alt="previewedImgProps?.alt ?? activeSrc"
              :draggable="false"
              :class="[
                previewedImgProps?.class,
                n('image'),
                { [n('image-moving')]: moving, [n('--prevent')]: imagePreventDefault },
              ]"
              :style="[
                previewedImgProps?.style,
                { transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale})` },
              ]"
              @click.stop
              @load="handleImgLoad"
              @error="handleImgError"
              @dragstart.prevent
              @contextmenu="imagePreventDefault && $event.preventDefault()"
            />
          </div>
        </slot>
      </div>
      <div v-if="isPreviewLoading" :class="n('loading')">
        <ImageLoadingIcon />
      </div>
      <PreviewToolbar v-if="showToolbar && mergedActions.length" :actions="actions" :actions-layout="mergedActions">
        <slot name="actions" />
      </PreviewToolbar>
      <button
        v-if="closable"
        type="button"
        :aria-label="labels.close"
        :class="n('close-btn')"
        data-image-preview-close
        data-image-preview-interactive
        @click="close"
      >
        <slot name="close-icon"><PreviewCloseIcon /></slot>
      </button>
      <slot name="overlay" />
      <slot name="extra" />
    </div>
  </Overlay>
</template>

<script lang="ts">
import {
  computed,
  defineComponent,
  nextTick,
  onBeforeUnmount,
  ref,
  toRefs,
  watch,
  type CSSProperties,
  type SlotsType,
} from 'vue'
import { useDirection } from '../_utils/direction'
import Overlay from '../overlay'
import { createNamespace } from '../utils/components'
import { usePopupContainer } from '../utils/popup-container'
import type { ImagePreviewActionName, ImagePreviewSlots } from './api'
import { usePreviewController } from './composables/usePreviewController'
import PreviewToolbar, { type ActionType } from './ImagePreviewToolbar.vue'
import {
  IconDownload,
  IconFullscreen,
  IconNext,
  IconOriginalSize,
  IconPrev,
  IconRotateLeft,
  IconRotateRight,
  IconZoomIn,
  IconZoomOut,
  ImageLoadingIcon,
  PreviewCloseIcon,
  useActionLabels,
} from './platform'
import { imagePreviewProps } from './previewProps'

const { name, n } = createNamespace('image-preview')

export default defineComponent({
  name,
  slots: Object as SlotsType<ImagePreviewSlots>,
  components: { Overlay, PreviewToolbar, ImageLoadingIcon, PreviewCloseIcon },
  inheritAttrs: false,
  props: imagePreviewProps,
  emits: [
    'update:open',
    'open-change',
    'open',
    'opened',
    'close',
    'closed',
    'key-escape',
    'long-press',
    'prev',
    'next',
    'download',
  ],
  setup(props, { emit }) {
    const refs = toRefs(props)
    const refWrapper = ref<HTMLElement>()
    const overlayRef = ref<{ _isTopLayer: (event?: Event) => boolean }>()
    let focusBeforeOpen: HTMLElement | null = null
    const { isRtl } = useDirection(() => refWrapper.value)
    const controller = usePreviewController({
      canHandleKeyboard: (event) => overlayRef.value?._isTopLayer(event) ?? false,
      isRtl,
      open: refs.open,
      defaultOpen: props.defaultOpen,
      src: refs.src,
      interaction: refs.interaction,
      defaultScale: refs.defaultScale,
      minScale: refs.minScale,
      maxScale: refs.maxScale,
      scaleStep: refs.scaleStep,
      wheelZoom: refs.wheelZoom,
      keyboard: refs.keyboard,
      draggable: refs.draggable,
      keepDragOffset: refs.keepDragOffset,
      overlayClosable: refs.overlayClosable,
      onOpenChange: (open) => {
        emit('update:open', open)
        emit('open-change', open)
      },
      onLongPress: () => emit('long-press'),
      onPrev: () => emit('prev'),
      onNext: () => emit('next'),
    })
    watch(
      controller.mergedOpen,
      (open, previous) => {
        const owner = refWrapper.value?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined)
        if (open) {
          focusBeforeOpen =
            owner?.activeElement && 'focus' in owner.activeElement ? (owner.activeElement as HTMLElement) : null
        } else if (previous && owner) {
          const target = focusBeforeOpen
          const active = owner.activeElement
          if (target?.isConnected && (active === owner.body || refWrapper.value?.contains(active))) {
            nextTick(() => {
              if (
                !controller.mergedOpen.value &&
                target.isConnected &&
                (owner.activeElement === active || owner.activeElement === owner.body)
              ) {
                target.focus({ preventScroll: true })
              }
            })
          }
          focusBeforeOpen = null
        }
      },
      { flush: 'sync', immediate: true },
    )

    const resolvedSrc = ref<string | undefined>()
    let resolvedPreviewValid = false
    let activeImageLoaded = false
    let retriedPreview = false
    const resolvingPreview = ref(false)
    const downloading = ref(false)
    let previewSessionGen = 0
    let downloadGen = 0
    let unmounted = false
    const activeSrc = computed(() => resolvedSrc.value ?? props.src)
    const hasPreviewResolver = () =>
      Boolean(props.resolveUrl && !(props.resolveUrl as { __downloadOnly?: boolean }).__downloadOnly)

    const isPreviewLoading = ref(Boolean(props.src || hasPreviewResolver()))
    function checkCachedActiveImage() {
      const target = activeSrc.value
      if (!target) {
        isPreviewLoading.value = false
        return
      }
      if (activeImageLoaded) {
        isPreviewLoading.value = false
        return
      }
      const images = refWrapper.value?.querySelectorAll<HTMLImageElement>('[data-image-preview-image]')
      if (images && Array.from(images).some((image) => image.getAttribute('src') === target && image.complete)) {
        activeImageLoaded = true
        isPreviewLoading.value = false
      }
    }
    async function runPreviewResolve(isRetry: boolean, targetSrc: string | undefined) {
      if (!hasPreviewResolver() || unmounted || !controller.mergedOpen.value || typeof window === 'undefined') {
        return
      }
      const gen = ++previewSessionGen
      resolvingPreview.value = true
      isPreviewLoading.value = true
      try {
        const next = await props.resolveUrl!({ src: targetSrc, action: 'preview' })
        if (unmounted || gen !== previewSessionGen || !controller.mergedOpen.value) {
          return
        }
        resolvingPreview.value = false
        if (typeof next === 'string' && next.length > 0) {
          const changed = next !== activeSrc.value
          resolvedSrc.value = next
          resolvedPreviewValid = true
          if (changed) {
            activeImageLoaded = false
            isPreviewLoading.value = true
            nextTick(checkCachedActiveImage)
            return
          }
          if (!isRetry) {
            checkCachedActiveImage()
            return
          }
        } else if (!isRetry && activeSrc.value) {
          resolvedPreviewValid = true
        } else {
          resolvedPreviewValid = false
        }
      } catch {
        if (unmounted || gen !== previewSessionGen || !controller.mergedOpen.value) {
          return
        }
        resolvingPreview.value = false
        resolvedPreviewValid = false
      }
      if (isRetry || !activeSrc.value) {
        resolvedPreviewValid = false
        isPreviewLoading.value = false
      } else {
        checkCachedActiveImage()
      }
    }
    function handlePreviewLoadCapture(event: Event) {
      if (resolvingPreview.value) {
        return
      }
      const image = event.target as HTMLImageElement
      if (image.getAttribute('src') === activeSrc.value) {
        activeImageLoaded = true
        isPreviewLoading.value = false
      }
    }
    function handlePreviewErrorCapture(event: Event) {
      if (resolvingPreview.value) {
        return
      }
      const image = event.target as HTMLImageElement
      if (image.getAttribute('src') !== activeSrc.value) {
        return
      }
      activeImageLoaded = false
      resolvedPreviewValid = false
      if (hasPreviewResolver() && !retriedPreview) {
        retriedPreview = true
        void runPreviewResolve(true, activeSrc.value)
        return
      }
      resolvedSrc.value = undefined
      isPreviewLoading.value = false
    }
    function handleImgLoad() {
      if (!resolvingPreview.value) {
        activeImageLoaded = true
        isPreviewLoading.value = false
      }
    }
    function handleImgError() {
      if (!resolvingPreview.value) {
        activeImageLoaded = false
        isPreviewLoading.value = false
      }
    }

    const popupTarget = usePopupContainer(() => props.popupContainer)
    const wrapperStyles = computed<CSSProperties>(() => ({
      position:
        props.popupContainer === false
          ? 'absolute'
          : popupTarget.value === 'body' || (typeof document !== 'undefined' && popupTarget.value === document.body)
            ? 'fixed'
            : 'absolute',
    }))
    const labels = useActionLabels()
    const desktopActions: ImagePreviewActionName[] = [
      'fullScreen',
      'rotateRight',
      'rotateLeft',
      'zoomIn',
      'zoomOut',
      'originalSize',
      'download',
    ]
    const mergedActions = computed(() => props.actionsLayout ?? (controller.isDesktop.value ? desktopActions : []))
    const toggleFullscreen = () => {
      const element = refWrapper.value
      const owner = element?.ownerDocument
      if (!element || !owner) {
        return undefined
      }
      return owner.fullscreenElement ? owner.exitFullscreen?.() : element.requestFullscreen?.()
    }
    async function download() {
      if (downloading.value) {
        return
      }
      const gen = downloadGen
      const isCurrent = () => !unmounted && controller.mergedOpen.value && gen === downloadGen
      downloading.value = true
      try {
        let url = activeSrc.value
        if (props.resolveUrl) {
          let next: string | undefined
          try {
            next = await props.resolveUrl({ src: url, action: 'download' })
          } catch {
            return
          }
          if (!isCurrent()) {
            return
          }
          if (typeof next === 'string' && next.length > 0) {
            url = next
          }
        }
        if (props.beforeDownload) {
          let allow: boolean | void
          try {
            allow = await props.beforeDownload({ url })
          } catch {
            return
          }
          if (!isCurrent() || allow === false) {
            return
          }
        }
        if (url) {
          const doc = refWrapper.value?.ownerDocument ?? (typeof document !== 'undefined' ? document : undefined)
          if (doc) {
            const anchor = doc.createElement('a')
            anchor.href = url
            anchor.download = ''
            anchor.target = '_blank'
            anchor.rel = 'noopener noreferrer'
            anchor.click()
          }
        }
        emit('download', { url })
      } finally {
        if (gen === downloadGen) {
          downloading.value = false
        }
      }
    }
    const actions = computed<ActionType[]>(() => [
      { key: 'prev', name: labels.value.prev, content: IconPrev, onClick: () => emit('prev') },
      { key: 'next', name: labels.value.next, content: IconNext, onClick: () => emit('next') },
      { key: 'fullScreen', name: labels.value.fullScreen, content: IconFullscreen, onClick: toggleFullscreen },
      { key: 'rotateLeft', name: labels.value.rotateLeft, content: IconRotateLeft, onClick: controller.rotateLeft },
      { key: 'rotateRight', name: labels.value.rotateRight, content: IconRotateRight, onClick: controller.rotateRight },
      { key: 'originalSize', name: labels.value.originalSize, content: IconOriginalSize, onClick: controller.reset },
      { key: 'zoomOut', name: labels.value.zoomOut, content: IconZoomOut, onClick: controller.zoomOut },
      { key: 'zoomIn', name: labels.value.zoomIn, content: IconZoomIn, onClick: controller.zoomIn },
      {
        key: 'download',
        name: labels.value.download,
        content: IconDownload,
        disabled: downloading.value,
        onClick: download,
      },
      { key: 'close', name: labels.value.close, content: PreviewCloseIcon, onClick: controller.close },
    ])

    function cancelOpenSession() {
      previewSessionGen++
      downloadGen++
      retriedPreview = false
      resolvingPreview.value = false
      downloading.value = false
    }

    function clearResolvedSource() {
      cancelOpenSession()
      resolvedSrc.value = undefined
      resolvedPreviewValid = false
      activeImageLoaded = false
    }

    watch(
      controller.mergedOpen,
      (open) => {
        cancelOpenSession()
        if (open) {
          if (!resolvedPreviewValid) {
            resolvedSrc.value = undefined
          }
          if (hasPreviewResolver() && !resolvedPreviewValid) {
            void runPreviewResolve(false, props.src)
          } else {
            isPreviewLoading.value = Boolean(activeSrc.value) && !activeImageLoaded
            nextTick(checkCachedActiveImage)
          }
        }
      },
      { immediate: true },
    )

    watch(
      () => [props.src, props.resolveUrl] as const,
      () => {
        clearResolvedSource()
        if (controller.mergedOpen.value && hasPreviewResolver()) {
          void runPreviewResolve(false, props.src)
          return
        }
        isPreviewLoading.value = Boolean(activeSrc.value)
        // A group keeps its slides mounted; cached images do not emit load again.
        checkCachedActiveImage()
      },
      { flush: 'post' },
    )

    onBeforeUnmount(() => {
      unmounted = true
      clearResolvedSource()
    })

    return {
      ...controller,
      n,
      refWrapper,
      overlayRef,
      wrapperStyles,
      activeSrc,
      isPreviewLoading,
      handlePreviewLoadCapture,
      handlePreviewErrorCapture,
      handleImgLoad,
      handleImgError,
      mergedActions,
      labels,
      actions,
      toggleFullscreen,
    }
  },
})
</script>
