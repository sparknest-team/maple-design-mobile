<template>
  <div
    :class="classes(n(), n('--' + listType), [mergedStatus, n('--status-' + mergedStatus)])"
    :aria-busy="mergedBusy || undefined"
  >
    <input
      ref="inputRef"
      :aria-describedby="describeError($attrs['aria-describedby'])"
      :aria-invalid="mergedStatus === 'danger' ? true : ($attrs['aria-invalid'] as HTMLAttributes['aria-invalid'])"
      :class="n('input')"
      type="file"
      :accept="accept"
      :capture="(capture === false ? undefined : capture === true ? '' : capture) as UploadCapture"
      :multiple="!replacementTarget && (multiple || directory)"
      :disabled="disabledState"
      :webkitdirectory="(!replacementTarget && directory) || undefined"
      @change="handleInputChange"
      @cancel="cancelChoose"
    />
    <div :class="n('content')">
      <PendingFeedback :loading="mergedBusy" />
      <template
        v-for="section in triggerPosition === 'after' ? ['list', 'trigger'] : ['trigger', 'list']"
        :key="section"
      >
        <template v-if="section === 'trigger'">
          <div
            v-if="showUploadButton && !maxReached"
            :ref="setTriggerRef"
            v-ripple="{ disabled: disabledState || hasInteractiveTrigger || !ripple }"
            :class="
              classes(
                n('trigger'),
                formatElevation(elevation, 2),
                [draggable, n('trigger--draggable')],
                [dragOver, n('trigger--dragover')],
              )
            "
            :role="hasInteractiveTrigger ? (describeError($attrs['aria-describedby']) ? 'group' : undefined) : 'button'"
            :aria-describedby="describeError($attrs['aria-describedby'])"
            :aria-invalid="
              mergedStatus === 'danger' ? true : ($attrs['aria-invalid'] as HTMLAttributes['aria-invalid'])
            "
            :tabindex="disabledState || hasInteractiveTrigger ? undefined : 0"
            :aria-disabled="disabledState"
            @click.capture="captureClick"
            @click="choose($event)"
            @keydown="handleKeydown"
            @dragover="draggable && handleDragOver($event)"
            @dragleave="handleDragLeave"
            @drop="draggable && handleDrop($event)"
          >
            <slot
              name="trigger"
              :choose-file="chooseFile"
              :disabled="disabledState"
              :drag-over="dragOver"
              :described-by="describeError($attrs['aria-describedby'])"
            >
              <IconPlus v-if="listType === 'picture-card' && !draggable" :class="n('trigger-icon')" />
              <IconUpload v-else :class="n('trigger-icon')" />
              <span :class="n('trigger-text')">{{ draggable ? text.dropFiles : text.upload }}</span>
            </slot>
          </div>
        </template>
        <div v-if="section === 'list' && showFileList" :class="n('list')">
          <template v-for="(file, index) in fileList" :key="file.uid">
            <slot name="item" v-bind="itemScope(file, index)">
              <div :class="classes(n('item'), n('item--' + file.status), formatElevation(elevation, 2))">
                <button
                  v-if="listType !== 'text'"
                  type="button"
                  :class="n('thumb')"
                  :disabled="mergedDisabled || !preview || previewingUids.has(file.uid)"
                  :aria-label="text.preview"
                  @click="uploader.preview(file, $event)"
                >
                  <img
                    v-if="isImage(file) && thumbSrc(file)"
                    :src="thumbSrc(file)"
                    :alt="file.name"
                    :style="{ objectFit: file.fit || imageFit }"
                    @error="handleThumbError(file)"
                  /><span v-else>{{ file.name?.slice(0, 1) || 'F' }}</span>
                  <span
                    v-if="isVideo(file) && formatVideoDuration(file.duration)"
                    :class="n('duration')"
                    :aria-label="`${text.duration} ${formatVideoDuration(file.duration)}`"
                    >{{ formatVideoDuration(file.duration) }}</span
                  >
                </button>
                <div :class="n('meta')">
                  <span :class="n('name')">{{ file.name }}</span><span :class="n('size')">{{
                    formatSize(file.size)
                  }}</span>
                  <span
                    v-if="listType === 'text' && isVideo(file) && formatVideoDuration(file.duration)"
                    :aria-label="`${text.duration} ${formatVideoDuration(file.duration)}`"
                    >{{ formatVideoDuration(file.duration) }}</span
                  >
                  <progress
                    v-if="file.status === 'uploading'"
                    :class="n('progress')"
                    :value="file.percent"
                    max="100"
                    :aria-label="file.name"
                  />
                  <span v-if="file.status === 'error'" role="status">{{ text.retry }}</span>
                </div>
                <div :class="n('actions')">
                  <button
                    v-if="showPreviewButton && preview && canPreviewFile(file)"
                    type="button"
                    :class="n('action')"
                    :disabled="mergedDisabled || previewingUids.has(file.uid)"
                    :aria-label="text.preview"
                    @click="uploader.preview(file, $event)"
                  >
                    <IconEye />
                  </button>
                  <a
                    v-if="showDownloadButton && !resolveUrl && !beforeDownload && file.url"
                    :class="n('action')"
                    :href="mergedDisabled ? undefined : file.url"
                    :role="mergedDisabled ? 'link' : undefined"
                    :tabindex="mergedDisabled ? -1 : undefined"
                    :aria-disabled="mergedDisabled || undefined"
                    :download="file.name"
                    :aria-label="text.download"
                    @click="handleNativeDownloadClick(file, $event)"
                    ><IconDownload
                  /></a>
                  <button
                    v-else-if="showDownloadButton && canDownloadFile(file)"
                    type="button"
                    :class="n('action')"
                    :disabled="mergedDisabled || downloadingUids.has(file.uid)"
                    :aria-label="text.download"
                    @click="handleManagedDownload(file)"
                  >
                    <IconDownload />
                  </button>
                  <button
                    v-if="showCancelButton && file.status === 'uploading'"
                    type="button"
                    :class="n('action')"
                    :disabled="disabledState"
                    :aria-label="text.cancel"
                    @click="uploader.abort(file)"
                  >
                    <IconClose />
                  </button>
                  <button
                    v-if="showRetryButton && ['error', 'canceled'].includes(file.status)"
                    type="button"
                    :class="n('action')"
                    :disabled="disabledState"
                    :aria-label="text.retry"
                    @click="uploader.retry(file)"
                  >
                    <IconRefresh />
                  </button>
                  <button
                    v-if="reupload"
                    type="button"
                    :class="n('action')"
                    :disabled="disabledState"
                    :aria-label="text.replace"
                    @click="chooseReplacement(file, $event)"
                  >
                    <IconRefresh />
                  </button>
                  <slot v-if="showRemoveButton" name="remove-button" v-bind="itemScope(file, index)"
                    ><button
                      type="button"
                      :class="n('action')"
                      :disabled="disabledState"
                      :aria-label="text.remove"
                      @click="uploader.remove(file)"
                    >
                      <IconClose /></button
                  ></slot>
                </div>
              </div>
            </slot>
          </template>
        </div>
      </template>
    </div>
    <PreviewPresentation
      :popup-container="popupContainer"
      :file="video"
      :label="text.preview"
      @close="closePreview"
      @closed="releaseClosedVideos"
    />
  </div>
</template>
<script setup lang="ts">
import type { ComponentPublicInstance, HTMLAttributes } from 'vue'
import {
  computed,
  getCurrentInstance,
  inject,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  reactive,
  ref,
  watch,
} from 'vue'
import { IconClose, IconDownload, IconEye, IconPlus, IconRefresh, IconUpload } from '@maple-design/icons-vue'
import { fieldEditorControlPending } from '../_components/field-presentation/editor-pending'
import PendingFeedback from '../_components/pending-feedback/PendingFeedback.vue'
import { usePendingFeedback } from '../_hooks/use-pending-feedback'
import { useFormErrorDescription } from '../form/error-description'
// Keep preview types erased from runtime dependencies.
import type { ImagePreviewExpose } from '../image/api'
// Internal controls depend on the preview service, not the installed Image family.
import { previewImage } from '../image/preview'
import Ripple from '../ripple'
import { createNamespace, formatElevation } from '../utils/components'
import { useUploader } from './composables/use-uploader'
import { useUploadForm } from './form-adapter'
// Vue's input type omits the empty-attribute form used for capture=true.
import type {
  UploadCapture,
  UploadEmits,
  UploadExpose,
  UploadFileItem,
  UploadPreviewEvent,
  UploadSlots,
} from './interfaces'
import PreviewPresentation from './preview-presentation.vue'
import { uploadProps } from './props'
import { useUploadTrigger } from './use-trigger'
import { useUploadLocale } from './use-upload-locale'
import { formatVideoDuration, isVideo } from './utils/video-duration'

defineOptions({ name: createNamespace('upload').name })
const props = defineProps(uploadProps)
const { describe: describeError } = useFormErrorDescription()
const emit = defineEmits<UploadEmits>()
const slots = defineSlots<UploadSlots>()
const vRipple = Ripple
const { n, classes } = createNamespace('upload')
const text = useUploadLocale()
const { mergedDisabled, mergedReadonly, mergedStatus, eventHandlers } = useUploadForm(props)
const actionFeedback = usePendingFeedback()
const instance = getCurrentInstance()
const resolvedThumbs = reactive(new Map<string, string>())
const resolvedPreviews = new Map<string, string>()
const failedThumbUids = reactive(new Set<string>())
const fileUrlSnapshots = new Map<
  string,
  readonly [string | undefined, string | undefined, string | undefined, string | undefined, boolean | undefined]
>()
const attemptedAutoThumbs = new Set<string>()
const resolvingThumbs = new Set<string>()
const retriedThumbs = new Set<string>()
const previewingUids = reactive(new Set<string>())
const downloadingUids = reactive(new Set<string>())
let thumbGeneration = 0
let actionGeneration = 0
let choosingToken: object | undefined
let mounted = false
let unmounted = false
const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico|jfif|heic|heif)$/i
const video = ref<UploadFileItem>()
let imageHandle: ImagePreviewExpose | undefined
const previewReleases = new Set<() => void>()
let videoRelease: (() => void) | undefined
const closedVideos: Array<() => void> = []
function hasUserPreviewListener() {
  let cur = instance
  if (cur?.parent && (cur.type as { name?: string }).name?.endsWith('Control')) {
    cur = cur.parent
  }
  const rawProps = cur?.vnode.props
  return Boolean(rawProps && (rawProps.onPreview || rawProps.onPreviewOnce))
}
function isFileReady(file: UploadFileItem) {
  return !['reading', 'uploading', 'error', 'canceled'].includes(file.status)
}
function classifyExt(input: string, isUrl: boolean): 'image' | 'non-image' | 'unknown' {
  const clean = input.split(/[?#]/)[0] || ''
  const pathOnly =
    isUrl && /^[a-z][a-z0-9+.-]*:\/\//i.test(clean) ? clean.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]*/i, '') : clean
  const base = pathOnly.split('/').pop() || ''
  if (IMAGE_EXT_RE.test(base)) {
    return 'image'
  }
  if (base.indexOf('.') > 0 && /\.[a-z][a-z0-9]{0,7}$/i.test(base)) {
    return 'non-image'
  }
  return 'unknown'
}
function isNonVideoImage(file: UploadFileItem, extraUrl?: string): boolean {
  if (isVideo(file)) {
    return false
  }
  if (typeof file.isImage === 'boolean') {
    return file.isImage
  }
  if (typeof props.isImage === 'boolean') {
    return props.isImage
  }
  if (typeof props.isImage === 'function') {
    return Boolean(props.isImage(file))
  }
  if (file.thumbnailUrl) {
    return true
  }
  if (file.type) {
    return file.type.startsWith('image/')
  }
  const candidates = [extraUrl, resolvedThumbs.get(file.uid), resolvedPreviews.get(file.uid), file.url].filter(
    Boolean,
  ) as string[]
  for (const u of candidates) {
    if (u.startsWith('data:')) {
      return u.startsWith('data:image/')
    }
  }
  if (file.name) {
    const c = classifyExt(file.name, false)
    if (c === 'image') {
      return true
    }
    if (c === 'non-image') {
      return false
    }
  }
  for (const u of candidates) {
    const c = classifyExt(u, true)
    if (c === 'image') {
      return true
    }
    if (c === 'non-image') {
      return false
    }
  }
  if (props.listType !== 'text') {
    return !failedThumbUids.has(file.uid)
  }
  return false
}
function thumbSrc(file: UploadFileItem) {
  return resolvedThumbs.get(file.uid) || file.thumbnailUrl || file.url
}
function canPreviewFile(file: UploadFileItem) {
  return Boolean(
    file.url ||
    file.thumbnailUrl ||
    resolvedThumbs.get(file.uid) ||
    (isFileReady(file) && (props.resolveUrl || props.beforePreview || hasUserPreviewListener())),
  )
}
function canDownloadFile(file: UploadFileItem) {
  return Boolean(file.url || (isFileReady(file) && (props.resolveUrl || props.beforeDownload)))
}
function createPreviewEvent(baseEvent: UploadPreviewEvent, url: string | undefined): UploadPreviewEvent {
  return {
    originalEvent: baseEvent.originalEvent,
    url,
    get defaultPrevented() {
      return baseEvent.defaultPrevented
    },
    preventDefault() {
      baseEvent.preventDefault()
    },
  }
}
function retainPreview(uids: string[]) {
  const release = uploader.retainUrls(uids)
  const done = () => {
    release()
    previewReleases.delete(done)
  }
  previewReleases.add(done)
  return done
}
function releaseClosedVideos() {
  closedVideos.splice(0).forEach((release) => release())
}
function openMediaViewer(file: UploadFileItem, targetUrl: string | undefined) {
  closePreview()
  if (isVideo(file)) {
    if (!targetUrl) {
      return
    }
    videoRelease = retainPreview([file.uid])
    video.value = targetUrl !== file.url ? { ...file, url: targetUrl } : file
    return
  }
  if (!isNonVideoImage(file, targetUrl)) {
    if (targetUrl && typeof window !== 'undefined') {
      window.open(targetUrl, '_blank', 'noopener,noreferrer')
    }
    return
  }
  const media = uploader.fileList.value.filter(
    (item) =>
      isNonVideoImage(item, item.uid === file.uid ? targetUrl : undefined) &&
      Boolean(
        item.url ||
        item.thumbnailUrl ||
        resolvedThumbs.get(item.uid) ||
        (isFileReady(item) && (props.resolveUrl || props.previewProps?.resolveUrl)),
      ),
  )
  if (!targetUrl && !props.resolveUrl && !props.previewProps?.resolveUrl) {
    return
  }
  const idx = media.findIndex((item) => item.uid === file.uid)
  const previewItems = idx >= 0 ? media : [file]
  const activeIndex = idx >= 0 ? idx : 0
  const images = previewItems.map((item) =>
    item.uid === file.uid
      ? (targetUrl ??
        resolvedPreviews.get(item.uid) ??
        item.url ??
        item.thumbnailUrl ??
        resolvedThumbs.get(item.uid) ??
        '')
      : resolvedPreviews.get(item.uid) || item.url || item.thumbnailUrl || resolvedThumbs.get(item.uid) || '',
  )
  const releaseImage = retainPreview(previewItems.map((item) => item.uid))
  const handedToThisModal = new Map<string, string>()
  try {
    imageHandle = previewImage({
      ...props.previewProps,
      images,
      modelValue: activeIndex,
      resolveUrl: props.resolveUrl
        ? async (ctx) => {
            const targetItem = previewItems[ctx.index] ?? file
            if (ctx.action === 'preview') {
              const cached = ctx.index === activeIndex && targetUrl ? targetUrl : resolvedPreviews.get(targetItem.uid)
              if (cached && handedToThisModal.get(targetItem.uid) !== cached) {
                handedToThisModal.set(targetItem.uid, cached)
                return cached
              }
              let next: string | undefined
              try {
                next = await props.resolveUrl!(targetItem, { action: 'preview' })
              } catch (err) {
                resolvedPreviews.delete(targetItem.uid)
                throw err
              }
              if (typeof next === 'string' && next.length > 0) {
                if (isNonVideoImage(targetItem, next)) {
                  resolvedPreviews.set(targetItem.uid, next)
                }
                handedToThisModal.set(targetItem.uid, next)
              } else {
                resolvedPreviews.delete(targetItem.uid)
              }
              return next
            }
            return props.resolveUrl!(targetItem, { action: ctx.action })
          }
        : props.previewProps?.resolveUrl,
      beforeDownload:
        props.beforeDownload || props.previewProps?.beforeDownload
          ? async (ctx) => {
              const targetItem = previewItems[ctx.index] ?? file
              if (props.beforeDownload) {
                const res = await actionFeedback.track(() => props.beforeDownload!(targetItem, { url: ctx.url }))
                if (res === false) {
                  return false
                }
              }
              if (props.previewProps?.beforeDownload) {
                return props.previewProps.beforeDownload(ctx)
              }
            }
          : undefined,
      onDownload: (ctx) => {
        const targetItem = previewItems[ctx.index] ?? file
        props.previewProps?.onDownload?.(ctx)
        emit('download', targetItem, { url: ctx.url })
      },
      onClosed: () => {
        releaseImage()
        props.previewProps?.onClosed?.()
      },
    })
  } finally {
    if (!imageHandle) {
      releaseImage()
    }
  }
}
async function runManagedPreview(file: UploadFileItem, baseEvent: UploadPreviewEvent, isCurrent: () => boolean) {
  if (previewingUids.has(file.uid)) {
    return
  }
  const gen = actionGeneration
  const checkCurrent = () => !unmounted && gen === actionGeneration && isCurrent()
  previewingUids.add(file.uid)
  try {
    const cachedPreview = isNonVideoImage(file) ? resolvedPreviews.get(file.uid) : undefined
    let url = cachedPreview || file.url || file.thumbnailUrl || resolvedThumbs.get(file.uid)
    if (props.resolveUrl && !cachedPreview) {
      let resolved: string | undefined
      try {
        resolved = await actionFeedback.track(() => props.resolveUrl!(file, { action: 'preview' }))
      } catch {
        return
      }
      if (!checkCurrent()) {
        return
      }
      if (typeof resolved === 'string' && resolved.length > 0) {
        url = resolved
        if (isNonVideoImage(file, resolved)) {
          resolvedPreviews.set(file.uid, resolved)
        }
      }
    }
    if (props.beforePreview) {
      let allow: boolean | void
      try {
        allow = await actionFeedback.track(() => props.beforePreview!(file, { url }))
      } catch {
        return
      }
      if (!checkCurrent() || allow === false) {
        return
      }
    }
    const event = createPreviewEvent(baseEvent, url)
    emit('preview', file, event)
    if (event.defaultPrevented || !props.preview || !checkCurrent()) {
      return
    }
    openMediaViewer(file, url)
  } finally {
    previewingUids.delete(file.uid)
  }
}
const uploader = useUploader({
  modelValue: () => (props.modelValue === null ? [] : props.modelValue),
  defaultValue: () => props.defaultValue,
  accept: () => props.accept,
  capture: () => props.capture,
  multiple: () => props.multiple,
  directory: () => props.directory,
  draggable: () => props.draggable,
  disabled: () => mergedDisabled.value,
  readonly: () => mergedReadonly.value,
  request: () => props.request,
  autoUpload: () => props.autoUpload,
  maxFiles: () => props.maxFiles,
  maxFileSize: () => props.maxFileSize,
  maxTotalSize: () => props.maxTotalSize,
  resolveType: () => props.resolveType,
  createThumbnailUrl: () => props.createThumbnailUrl,
  beforeAdd: (files) => (props.beforeAdd ? props.beforeAdd(files) : files),
  beforeRead: () => props.beforeRead,
  beforeUpload: () => props.beforeUpload,
  beforeRemove: () => props.beforeRemove,
  onRead: (file) => emit('read', file),
  onUpdateModelValue: (files) => emit('update:modelValue', files),
  onChange: (files, file) => {
    emit('change', files, file)
    eventHandlers.value?.onChange?.()
  },
  onRejected: (files) => emit('rejected', files),
  onExceed: (files, list) => emit('exceed', files, list),
  onProgress: (file, event) => emit('progress', file, event),
  onSuccess: (file) => emit('success', file),
  onError: (file) => emit('error', file),
  onReplace: (file, previous) => emit('replace', file, previous),
  onRemove: (file) => emit('remove', file),
  onPreview: (file, baseEvent, isCurrent) => {
    if (!props.resolveUrl && !props.beforePreview) {
      const url = file.url || file.thumbnailUrl
      const event = createPreviewEvent(baseEvent, url)
      emit('preview', file, event)
      if (event.defaultPrevented || !props.preview || !isCurrent()) {
        return
      }
      openMediaViewer(file, url)
      return
    }
    void runManagedPreview(file, baseEvent, isCurrent)
  },
})
const mergedBusy = computed(() => uploader.guardPending.value || actionFeedback.pending.value)
const editorPending = inject(fieldEditorControlPending, undefined)
watch(
  uploader.editorPending,
  (value) => {
    if (editorPending) {
      editorPending.value = value
    }
  },
  { flush: 'sync' },
)
onBeforeUnmount(() => {
  if (editorPending) {
    editorPending.value = false
  }
})
const {
  fileList,
  maxReached,
  disabled: disabledState,
  inputRef,
  dragOver,
  chooseFile: chooseNativeFile,
  replacementTarget,
  cancelChoose,
  handleInputChange,
  handleDragOver,
  handleDragLeave,
  handleDrop,
} = uploader
const { triggerRef, hasInteractiveTrigger, captureClick, claim, chooser, isClaimed } = useUploadTrigger(
  Boolean(slots.trigger && props.initialTriggerInteractive),
)
function setTriggerRef(element: Element | ComponentPublicInstance | null) {
  triggerRef.value = element ? (element as HTMLElement) : undefined
}
function chooseFile() {
  return claim() ? chooseNativeFile() : Promise.resolve()
}
function closePreview() {
  if (videoRelease) {
    closedVideos.push(videoRelease)
    videoRelease = undefined
  }
  video.value = undefined
  imageHandle?.close()
  imageHandle = undefined
}
function itemScope(file: UploadFileItem, index: number) {
  return {
    file,
    index,
    remove: () => uploader.remove(file),
    retry: () => uploader.retry(file),
    abort: () => uploader.abort(file),
    replace: () => uploader.replace(file),
  }
}
async function chooseReplacement(file: UploadFileItem, event: Event) {
  if (disabledState.value || choosingToken) {
    return
  }
  const openPicker = chooser(() => uploader.replace(file), event)
  if (!props.beforeChoose) {
    await openPicker()
    return
  }
  const token = {}
  const gen = actionGeneration
  choosingToken = token
  try {
    const allow = await actionFeedback.track(() => props.beforeChoose!(event))
    if (allow === false || unmounted || disabledState.value || gen !== actionGeneration || choosingToken !== token) {
      return
    }
    await openPicker()
  } catch {
    /* A rejected chooser preserves the previous attachment. */
  } finally {
    if (choosingToken === token) {
      choosingToken = undefined
    }
  }
}
async function choose(event: Event, ownKeydown = false) {
  if (disabledState.value || choosingToken || isClaimed(event) || (!ownKeydown && event.defaultPrevented)) {
    return
  }
  const openPicker = chooser(chooseNativeFile, event)
  if (!props.beforeChoose) {
    await openPicker()
    return
  }
  const token = {}
  const gen = actionGeneration
  choosingToken = token
  try {
    const allow = await actionFeedback.track(() => props.beforeChoose!(event))
    if (allow === false || unmounted || disabledState.value || gen !== actionGeneration || choosingToken !== token) {
      return
    }
    await openPicker()
  } catch {
    /* A rejected chooser does not open the native picker. */
  } finally {
    if (choosingToken === token) {
      choosingToken = undefined
    }
  }
}
function isImage(file: UploadFileItem) {
  if (isVideo(file)) {
    return Boolean(file.thumbnailUrl || resolvedThumbs.get(file.uid))
  }
  return isNonVideoImage(file)
}
function handleNativeDownloadClick(file: UploadFileItem, event: MouseEvent) {
  if (mergedDisabled.value) {
    event.preventDefault()
    return
  }
  emit('download', file, { url: file.url })
}
async function handleManagedDownload(file: UploadFileItem) {
  if (mergedDisabled.value || downloadingUids.has(file.uid)) {
    return
  }
  const gen = actionGeneration
  const isCurrent = () => !unmounted && !mergedDisabled.value && gen === actionGeneration
  downloadingUids.add(file.uid)
  try {
    let url = file.url
    if (props.resolveUrl) {
      let resolved: string | undefined
      try {
        resolved = await actionFeedback.track(() => props.resolveUrl!(file, { action: 'download' }))
      } catch {
        return
      }
      if (!isCurrent()) {
        return
      }
      if (typeof resolved === 'string' && resolved.length > 0) {
        url = resolved
      }
    }
    if (props.beforeDownload) {
      let allow: boolean | void
      try {
        allow = await actionFeedback.track(() => props.beforeDownload!(file, { url }))
      } catch {
        return
      }
      if (!isCurrent() || allow === false) {
        return
      }
    }
    if (url && typeof document !== 'undefined') {
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = file.name ?? ''
      anchor.target = '_blank'
      anchor.rel = 'noopener noreferrer'
      anchor.click()
    }
    emit('download', file, { url })
  } finally {
    downloadingUids.delete(file.uid)
  }
}
function syncAutoThumbnails() {
  if (!mounted || unmounted || props.listType === 'text' || !props.resolveUrl) {
    return
  }
  const gen = thumbGeneration
  const resolver = props.resolveUrl
  for (const file of fileList.value) {
    if (
      file.thumbnailUrl ||
      file.url ||
      !isFileReady(file) ||
      !isNonVideoImage(file) ||
      resolvedThumbs.has(file.uid) ||
      resolvingThumbs.has(file.uid) ||
      attemptedAutoThumbs.has(file.uid)
    ) {
      continue
    }
    const uid = file.uid
    attemptedAutoThumbs.add(uid)
    resolvingThumbs.add(uid)
    void Promise.resolve(resolver(file, { action: 'thumbnail' }))
      .then((nextUrl) => {
        if (unmounted || gen !== thumbGeneration) {
          return
        }
        if (typeof nextUrl === 'string' && nextUrl.length > 0 && fileList.value.some((item) => item.uid === uid)) {
          resolvedThumbs.set(uid, nextUrl)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (gen === thumbGeneration) {
          resolvingThumbs.delete(uid)
        }
      })
  }
}
async function handleThumbError(file: UploadFileItem) {
  if (!props.resolveUrl || retriedThumbs.has(file.uid)) {
    failedThumbUids.add(file.uid)
    return
  }
  const uid = file.uid
  const failedSrc = thumbSrc(file)
  const gen = thumbGeneration
  retriedThumbs.add(uid)
  try {
    const nextUrl = await props.resolveUrl(file, { action: 'thumbnail' })
    if (unmounted || gen !== thumbGeneration) {
      return
    }
    if (
      typeof nextUrl === 'string' &&
      nextUrl.length > 0 &&
      nextUrl !== failedSrc &&
      fileList.value.some((item) => item.uid === uid)
    ) {
      resolvedThumbs.set(uid, nextUrl)
      return
    }
  } catch {
    if (unmounted || gen !== thumbGeneration) {
      return
    }
  }
  if (fileList.value.some((item) => item.uid === uid)) {
    failedThumbUids.add(uid)
  }
}
function handleKeydown(event: KeyboardEvent) {
  if (event.defaultPrevented || hasInteractiveTrigger.value || event.target !== event.currentTarget) {
    return
  }
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    void choose(event, true)
  }
}
function formatSize(size?: number) {
  return size === undefined
    ? ''
    : size < 1024
      ? size + ' B'
      : size < 1048576
        ? (size / 1024).toFixed(1) + ' KB'
        : (size / 1048576).toFixed(1) + ' MB'
}
watch(
  () =>
    fileList.value.map(
      (file) => [file.uid, file.status, file.url, file.thumbnailUrl, file.name, file.type, file.isImage] as const,
    ),
  (entries) => {
    const ids = new Set(entries.map(([uid]) => uid))
    if (video.value && !ids.has(video.value.uid)) {
      closePreview()
    }
    for (const [uid, _status, url, thumbnailUrl, name, type, itemIsImage] of entries) {
      const prevSnap = fileUrlSnapshots.get(uid)
      if (
        prevSnap &&
        (prevSnap[0] !== url ||
          prevSnap[1] !== thumbnailUrl ||
          prevSnap[2] !== name ||
          prevSnap[3] !== type ||
          prevSnap[4] !== itemIsImage)
      ) {
        resolvedPreviews.delete(uid)
        resolvedThumbs.delete(uid)
        failedThumbUids.delete(uid)
        attemptedAutoThumbs.delete(uid)
        retriedThumbs.delete(uid)
      }
      fileUrlSnapshots.set(uid, [url, thumbnailUrl, name, type, itemIsImage])
    }
    for (const uid of [...fileUrlSnapshots.keys()]) {
      if (!ids.has(uid)) {
        fileUrlSnapshots.delete(uid)
      }
    }
    for (const uid of [...resolvedPreviews.keys()]) {
      if (!ids.has(uid)) {
        resolvedPreviews.delete(uid)
      }
    }
    for (const uid of [...resolvedThumbs.keys()]) {
      if (!ids.has(uid)) {
        resolvedThumbs.delete(uid)
      }
    }
    for (const uid of [...failedThumbUids]) {
      if (!ids.has(uid)) {
        failedThumbUids.delete(uid)
      }
    }
    for (const uid of [...attemptedAutoThumbs]) {
      if (!ids.has(uid)) {
        attemptedAutoThumbs.delete(uid)
      }
    }
    for (const uid of [...retriedThumbs]) {
      if (!ids.has(uid)) {
        retriedThumbs.delete(uid)
      }
    }
    syncAutoThumbnails()
  },
)
watch(
  () => props.resolveUrl,
  () => {
    thumbGeneration++
    resolvedThumbs.clear()
    resolvedPreviews.clear()
    failedThumbUids.clear()
    attemptedAutoThumbs.clear()
    resolvingThumbs.clear()
    retriedThumbs.clear()
    syncAutoThumbnails()
  },
)
watch(
  () => props.isImage,
  () => {
    failedThumbUids.clear()
    syncAutoThumbnails()
  },
)
watch(
  () => props.listType,
  () => {
    syncAutoThumbnails()
  },
)
function resetUpload() {
  if (!disabledState.value) {
    actionGeneration++
    choosingToken = undefined
    actionFeedback.cancel()
    resolvedPreviews.clear()
    failedThumbUids.clear()
    fileUrlSnapshots.clear()
    previewingUids.clear()
    downloadingUids.clear()
  }
  uploader.reset()
}
onMounted(() => {
  mounted = true
  syncAutoThumbnails()
})
onDeactivated(() => {
  actionGeneration++
  choosingToken = undefined
  actionFeedback.cancel()
  previewingUids.clear()
  downloadingUids.clear()
})
onActivated(() => {
  syncAutoThumbnails()
})
onBeforeUnmount(() => {
  unmounted = true
  thumbGeneration++
  actionGeneration++
  choosingToken = undefined
  actionFeedback.cancel()
  resolvedPreviews.clear()
  failedThumbUids.clear()
  fileUrlSnapshots.clear()
  previewingUids.clear()
  downloadingUids.clear()
  closePreview()
  previewReleases.forEach((release) => release())
  releaseClosedVideos()
})
defineExpose<UploadExpose>({
  replace: uploader.replace,
  chooseFile,
  submit: uploader.submit,
  abort: uploader.abort,
  retry: uploader.retry,
  remove: uploader.remove,
  reset: resetUpload,
  clearSuccess: uploader.clearSuccess,
  clearError: uploader.clearError,
  getFiles: uploader.getFiles,
  closePreview,
  preview: uploader.preview,
})
</script>
