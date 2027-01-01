# Upload

Select files by clicking or dragging, with image lists, previews and controlled uploads. Examples use local files and simulated requests.

## Basic examples

### Basic usage

Choose one or more local files and remove them from the list. Without `request`, files are read locally without requests.

```demo
../example/demos/en-US/read-only.vue
```

### List types

Switch between text, picture and picture-card using the same file list. Add or remove files, then switch layouts without losing the selection.

```demo
../example/demos/en-US/list-type.vue
```

### Upload trigger position

Switch the entry between before and after the file list, then compare the three list types. The default places the entry after the list. Switching position keeps the selected files and their order.

```demo
../example/demos/en-US/trigger-position.vue
```

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

```demo
../example/demos/appearance-lab.en-US.vue
```

## Selection and validation

### Drag and drop

Click the drop zone or drag images into it, then click a thumbnail to preview. Touch devices can use the file picker.

```demo
../example/demos/en-US/draggable-picture.vue
```

### File validation

Accept images only, up to 3 files and 2 MiB per image. Rejections show a reason; remove an image to make room for another.

```demo
../example/demos/en-US/picture-limits.vue
```

### Single file and replacement

Use max-files="1" with reupload. Click the replacement action to choose a new image; the list keeps one file.

```demo
../example/demos/en-US/replacement.vue
```

### Select a directory

Select a folder to list its files. Use ordinary multiple selection on browsers or devices without directory support.

For photos, use `accept="image/*"`. Leave `capture` unset or set `:capture="false"` to keep the system file/photo picker. Use `capture` only for direct camera capture; available choices depend on the browser and device.

```demo
../example/demos/en-US/directory.vue
```

## Preview and states

### Image and video preview

Preview the included image, or select a local video and click its thumbnail to play it. Turn preview off to disable the built-in viewer.

```demo
../example/demos/en-US/preview.vue
```

### Readonly, disabled and reading mode

Switch the same data between editable, readonly, disabled and reading modes. Readonly keeps preview; disabled blocks interaction; reading mode shows the value without the upload editor.

```demo
../example/demos/en-US/states.vue
```

### Custom trigger and preview

Customize the trigger and remove action with slots, and use the preview event to open a custom preview Dialog.

```demo
../example/demos/en-US/custom-surface.vue
```

## Upload workflow

### Manual upload, progress and retry

Choose files or add a sample, then start uploading. Cancel active uploads and retry a simulated first failure. A local timer in `request` simulates async transport without sending files.

`beforeUpload` returning `false` or resolving to `false` is a business veto: no transport starts, the item stays `ready`, and neither `error` nor `rejected` is emitted. Throwing or rejecting is a preparation failure: no transport starts, the item becomes `error`, and the existing `error(item)` event reports the original cause as `item.error` exactly once. This event covers preparation and transport failures; it does not imply an HTTP request was sent. Both outcomes permit a later submission with a valid hook result. Notification return Promises do not hold the preparation task open. Obsolete or canceled attempts cannot report a new `error`.

```demo
../example/demos/en-US/manual-upload.vue
```

### Confirm before removing

Removing a file opens a confirmation Dialog. Cancel keeps the file; confirm removes it.

```demo
../example/demos/en-US/remove-confirm.vue
```

### Externally managed upload state

Manage progress and results through the read event. Add a sample and complete it to see the controlled list update; no `request` executor is configured.

```demo
../example/demos/en-US/external-state.vue
```

## Composed examples

### External upload button

Hide the built-in trigger and call chooseFile() from an external button. Place the button before or after the list without changing the files.

```demo
../example/demos/en-US/external-trigger.vue
```

### Upload in a Dialog

Open a Dialog to select or drop images and preview them. Closing keeps the selection so you can continue next time.

```demo
../example/demos/en-US/dialog-upload.vue
```

### Paste clipboard images

Paste images into the input area and use useUploader.addFiles to reuse reading and validation. Ordinary text keeps its native input behavior.

```demo
../example/demos/en-US/clipboard.vue
```

## Editing and confirmation

Set `edit-mode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

Use `before-commit` to validate a save. A failed check keeps the editor open.

Attachment confirmation commits file-list relationships; it cannot undo completed remote uploads or permanent deletion. To defer network side effects, set `auto-upload="false"` and upload after the final business submission.

## Replacing attachments and video duration

`reupload` defaults to `false`. When enabled, each attachment has Replace, including at `max-files`. `replace(file, replacement?)` opens a single-file chooser when replacement is omitted or directly validates/proposes a supplied `File`. The replacement chooser respects `before-choose`/disabled/readonly and does not support multiple selection.

New files pass before-add, before-read, accept, individual/total size/count checks, then before-remove. Count/total calculations subtract the old item. Canceling selection, validation/guard rejection or externally removed targets preserve the original. Accepted replacements use a new UID at the same position and emit `replace(next, previous)` plus `change`, without remove or server-deletion requests. Controlled parents decide acceptance. Acceptance aborts and invalidates old upload attempts. Later upload failure displays an error/retry state without restoring the old file automatically.

`UploadFileItem.duration?: number` is seconds. Finite nonnegative values display `mm:ss`/`h:mm:ss`; 0 displays `00:00`, unknown/invalid values remain hidden. Local video metadata waits at most 5 seconds and cleans temporary URLs/listeners/timers on success, failure, abort or unmount. Remote records may supply duration directly; reading it does not request remote videos. Text lists show duration text; image layouts show badges.

| New entry | Type / default |
| --------------------------- | -------------------------------------------------------- |
| reupload | boolean / false |
| replace(file, replacement?) | `Promise<void>`; a method completion, not successful remote upload |
| replace event | next: UploadFileItem, previous: UploadFileItem; model proposal |
| item slot replace | () => Promise\<void\>; open this item's replacement chooser |
| duration | Optional UploadFileItem duration in seconds |

The complete-form example uses data-url to retain local attachment drafts across popup switches without temporary object URLs. Production uploads can return `{ url, thumbnailUrl }` from `request` to merge server URLs automatically (or store them explicitly). The creating component/preview references still own object-url lifetimes.

## Async operation feedback

Awaited before-* hooks show loading feedback and aria-busy. Rejection/failure restores interaction, and repeated input does not restart the same operation. Ordinary event return Promises do not participate. Files remain concurrent; feedback aggregates all current guard tasks without treating change/progress notifications as tasks.

`useUploader()` exposes readonly `guardPending`, aggregating currently awaited before hooks. It does not represent upload progress.

Calling `reset()` while disabled or readonly is a no-op and does not clear the pending state of an unfinished hook. A late `beforeAdd` error from work cancelled by reset, deactivation, or unmount does not emit a rejection; an error settling while disabled or readonly also does not emit one. If a `rejected` or `exceed` callback synchronously resets the uploader, prepared files from that batch are not committed. If a list update, change, or read callback resets synchronously, superseded notifications from that operation are stopped.

In field confirmation mode, confirmation waits for file preparation and before hooks; closing the editor still cancels the current edit.

## Dynamic presigned URL resolution and preview/download interception

- **Image Detection Priority**: `file.isImage` > component `is-image` > built-in inference (`type: 'image/*'` or image extensions > explicit non-image MIME/extensions like `.pdf` > extensionless ID-only items in `picture` / `picture-card` mode probe as images by default and fall back to file placeholders on load failure).
- **On-Demand Resolution & Caching**: Images without initial URLs resolve `thumbnail` on mount and reuse resolved `preview` URLs across modal close/reopen (refreshing once on 403 `error`); non-image files make 0 mount requests, resolve only when previewed or downloaded, and never mutate `UploadFileItem`.
- **Preview Routing**: Return `false` in `before-preview` for custom takeover (suppressing `@preview`); built-in preview prefers `url || thumbnailUrl`, routing images to `ImagePreviewGroup` (forwarding `preview-props`), videos to the video modal, and other files (such as PDFs) to a new browser tab (`window.open`).
- **Cross-Origin Download**: Browsers ignore `<a download>` on cross-origin URLs without `Content-Disposition: attachment`; use `before-download` (`fetch/axios -> Blob -> return false`) to save cross-origin OSS or stream files locally.

## Selecting files

Use `trigger-position="before"` or `trigger-position="after"` to place the built-in entry before or after the file list; the default is after. This also applies to the `trigger` slot and drag-and-drop entry. Values describe DOM order and are not rewritten in RTL. For fully external buttons, set `:show-upload-button="false"` and call the instance method `chooseFile()`.

Public variable suffixes match across platforms; all defaults appear below with c / mp prefixes respectively.

## API

### Upload Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| model-value | `UploadFileItem[] \| null` | `undefined` | Controlled file queue (use with `v-model`), managing the full `ready -> uploading -> success/error` (and `canceled`) lifecycle |
| default-value | `UploadFileItem[]` | `[]` | Initial uncontrolled file list |
| accept | `string` | `undefined` | Accepted file types, e.g. image/* |
| capture | `boolean \| 'user' \| 'environment'` | `false` | False or omitted preserves photo selection; true requests capture, user / environment requests the front / rear camera; device and browser support varies |
| multiple | `boolean` | `false` | Allow multiple files |
| reupload | `boolean` | `false` | Allow replacing a selected file |
| directory | `boolean` | `false` | Select a directory; multiple provides an alternative on unsupported devices |
| draggable | `boolean` | `false` | Enable drag and drop |
| disabled | `boolean` | `undefined` | Disable interaction; inherits Form, explicit false overrides |
| status | `SemanticStatus` | undefined | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| readonly | `boolean` | `undefined` | Read-only; inherits Form, explicit false overrides |
| read-pretty | `boolean` | `undefined` | Pure reading mode: hides the editor and shows the field value. Inherits from FormItem / Form; explicit false overrides inheritance. Resolves to false when unset. |
| request | `(file: UploadFileItem, context: { signal: AbortSignal; onProgress: (percent: number, event?: ProgressEvent) => void }) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } \| void>` | `undefined` | Managed async upload executor; Upload manages `AbortController` automatically (aborting on cancel, replace, deactivation or unmount), advances to `success` on resolve (merging non-empty `url` / `thumbnailUrl` when returned), and advances to `error` on rejection or throw |
| auto-upload | `boolean` | `true` | Upload automatically after selection; requires `request` |
| max-files | `number` | `undefined` | Maximum file count; applies when greater than 0 |
| max-file-size | `number` | `undefined` | Maximum size per file in bytes |
| max-total-size | `number` | `undefined` | Maximum total file size in bytes |
| resolve-type | `'file' \| 'data-url' \| 'object-url'` | `'object-url'` | File reading mode; object-url generates url for files and thumbnailUrl for images |
| create-thumbnail-url | `(options: UploadThumbnailOptions) => string \| Promise<string \| undefined> \| undefined` | `undefined` | Custom thumbnail URL; caller owns the URL and its cleanup |
| resolve-url | `(file: UploadFileItem, context: { action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | `undefined` | On-demand or 403 single-retry URL resolver (`'thumbnail' \| 'preview' \| 'download'`) without mutating `UploadFileItem` |
| before-choose | `(event: Event) => boolean \| void \| Promise<boolean \| void>` | `undefined` | Async guard before opening the native file picker (including replacement); shows pending feedback and prevents duplicate triggers while awaited, and aborts opening on `false` or rejection |
| before-add | `(files: File[]) => File[] \| Promise<File[]>` | `undefined` | Filter or replace a batch of incoming files |
| before-read | `(file: File) => boolean \| File \| Promise<boolean \| File>` | `undefined` | Validate before reading; false / rejection rejects, replacements are revalidated |
| before-upload | `(file: UploadFileItem) => boolean \| File \| Blob \| Promise<boolean \| File \| Blob>` | `undefined` | Validate before upload; false keeps ready, throw / rejection reports error, replacements are revalidated |
| before-remove | `(file: UploadFileItem, fileList: UploadFileItem[]) => boolean \| Promise<boolean>` | `undefined` | Validate before removal; false / rejection prevents removal |
| before-preview | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | `undefined` | Async guard before preview (`(file, { url })`); false / rejection aborts built-in preview and suppresses `preview` |
| before-download | `(file: UploadFileItem, context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | `undefined` | Async guard before download (`(file, { url })`); false / rejection aborts built-in download and suppresses `download` |
| list-type | `'text' \| 'picture' \| 'picture-card'` | `'text'` | File list appearance; supported on both platforms |
| initial-trigger-interactive | `boolean` | `false` | The custom trigger slot provides its own interactive control on first render. After mount, Upload checks the rendered content. |
| trigger-position | `'before' \| 'after'` | `'after'` | Place the upload entry before or after the file list; applies to every list-type, custom trigger slots and drag-and-drop entries. Values describe DOM order and are not rewritten in RTL. |
| image-fit | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` | Thumbnail fit; item.fit overrides |
| is-image | `boolean \| ((file: UploadFileItem) => boolean)` | `-` | Explicitly classify files as images (e.g., extensionless file streams); per-item `file.isImage` takes precedence |
| preview | `boolean` | `true` | Enable built-in image / video preview |
| preview-props | `Partial<ImagePreviewGroupProps>` | `undefined` | Options forwarded to the built-in `ImagePreviewGroup` viewer |
| show-file-list | `boolean` | `true` | Show the file list |
| show-upload-button | `boolean` | `true` | Show the file selection button |
| show-remove-button | `boolean` | `true` | Show the remove button |
| show-retry-button | `boolean` | `true` | Show the retry button |
| show-cancel-button | `boolean` | `true` | Show the cancel button |
| show-preview-button | `boolean` | `true` | Show the preview button |
| show-download-button | `boolean` | `false` | Show the download button; disabled prevents interaction |
| elevation | `boolean \| number` | `false` | Elevation of the upload trigger |
| ripple | `boolean` | `true` | Enable the upload trigger ripple |
| `empty-values` | `readonly unknown[]` | Inherited | Values treated as empty. The field overrides FormItem and Form with the entire list. Built-in required validation uses this list. [Empty-value rules](/en-US/guide/empty-values/) |
| `empty-text` | `string` | `'-'` | Placeholder for empty values in read-pretty mode. Field settings override FormItem and Form. The read slot takes precedence. An empty string is valid. |

UploadFileItem requires uid, status and percent. name/size/type/file/url/thumbnailUrl/isImage/fit/duration/response/error are optional (`isImage?: boolean`, default `-`, overrides image detection per item). status is ready/reading/uploading/success/error/canceled/removed.

### Upload Events

| Event | When it fires | Listener arguments |
| --- | --- | --- |
| `update:modelValue` | Requests an updated file list. | `files: UploadFileItem[] \| null` |
| `change` | The queue or file state changes. The second argument identifies the affected file when available. | `files: UploadFileItem[] \| null, file?: UploadFileItem` |
| `read` | A local file has been read. | `file: UploadFileItem` |
| `rejected` | Files fail filtering, reading, count or size checks. | `files: UploadRejectedFile[]` |
| `exceed` | The selection exceeds the file count limit. | `files: File[], fileList: UploadFileItem[]` |
| `progress` | The active upload request reports progress. | `file: UploadFileItem, event?: ProgressEvent` |
| `success` | The active upload request succeeds. | `file: UploadFileItem` |
| `error` | The active upload request fails. | `file: UploadFileItem` |
| `replace` | A new file replaces an existing file. | `file: UploadFileItem, previous: UploadFileItem` |
| `remove` | Removal is requested after the removal guard accepts the file. | `file: UploadFileItem` |
| `preview` | Emitted after the preview guard passes (`event.url` carries the resolved preview URL). Prefer `before-preview` for async interception or custom takeover; synchronous `event.preventDefault()` remains supported. | `file: UploadFileItem, event: UploadPreviewEvent` |
| `download` | Pure post-action notification emitted after built-in download completes (from list action or built-in image preview toolbar). | `file: UploadFileItem, context: { url: string \| undefined }` |

### Upload Slots

| Slot | Description | Arguments |
| --- | --- | --- |
| `trigger` | custom selection entry. | `{chooseFile, dragOver, disabled, describedBy}` |
| `item` | customize a whole file item. | `{file, index, remove, retry, abort, replace}` |
| `remove-button` | customize removal actions. | `{file, index, remove, retry, abort, replace}` |
| `read` | field reading content; value is the nullable file model and text is formatted content. This differs from the file-read completion event. | `{value, text}` |

If your `trigger` slot renders a visible button on the server, set `initial-trigger-interactive` on Upload. The button then supplies the initial keyboard entry. Omit the prop for text or decorative content so the wrapper supplies that entry. After hydration, Upload uses the rendered controls and their visibility. The control is checked again when the viewport resizes or the reduced-motion, color-scheme, or forced-colors preference changes.

Display-only content uses the wrapper button role and Enter/Space entry. Interactive custom content owns its keyboard behavior; the wrapper adds no button role or Tab stop. Bind the slot disabled value to your button. To associate the button itself with form errors and Upload's aria-describedby, bind the slot's describedBy to the button's aria-describedby; it updates as errors appear and clear. Calling chooseFile directly needs no .stop: bubbling does not choose again or also invoke `before-choose`. Custom buttons relying on bubbling still pass through the `before-choose` guard.

```vue
<mp-upload aria-describedby="upload-hint">
  <template #trigger="{ chooseFile, disabled, describedBy }">
    <button type="button" :disabled="disabled" :aria-describedby="describedBy" @click="chooseFile">Choose files</button>
  </template>
</mp-upload>
<p id="upload-hint">Choose files</p>
```

Use `before-choose` for asynchronous pre-selection checks (preventing duplicate triggers and marking `aria-busy` while awaited, aborting on `false` or rejection, and expiring cleanly on unmount or KeepAlive deactivation), or synchronously call `event.preventDefault()` on your custom button before awaiting and invoking `chooseFile` yourself. Click listener Promises are not collected.

### Upload Methods

Provides chooseFile(), replace(file,replacement?), submit(file?), abort(file?), retry(file), remove(file), reset(), clearSuccess(), clearError(), getFiles(status?), preview(file) and closePreview(). useUploader(options) provides headless upload logic, addFiles(files), and input/drag handlers.

chooseFile, replace, submit, retry and remove return `Promise<void>`. submit/retry await `before-upload` preparation hooks and the `request` Promise lifecycle (settling cleanly on resolve, rejection or abort), while `success` / `error` events report results. chooseFile completion does not mean the user has selected a file, and remove completion does not mean a controlled parent accepted its proposal. Item/remove-button remove, retry and replace, and trigger chooseFile retain the same Promise types.

All public methods are callable before the editor first mounts. When it is unmounted, closed or deactivated, getFiles(status?) returns shallow snapshots of the accepted model filtered by status; asynchronous mutations settle as no-ops and synchronous mutations are no-ops. To perform an operation, first open and mount the editor through field interaction or controlled open, or use editMode="direct". Stored method references forward to the current instance after closing/reopening; cancelling an editor preserves the accepted model.

### Controlled state and lifecycle

Controlled `v-model` (`model-value`) manages the full `ready -> uploading -> success/error` (as well as `canceled` and removal) queue lifecycle: every read, progress update, cancellation, success (merging any non-empty `url` / `thumbnailUrl` returned by `request`) or failure emits immutable list proposals via `update:modelValue` and `change`. If a controlled parent rejects an addition, only read/list proposals emit; automatic upload waits until that uid is accepted, then runs once. Same-tick proposals merge transactionally; across ticks, the actual parent list is authoritative. Rejected entries do not count toward total size. Parents own consistency of late list replacements. When remote `url` / `thumbnailUrl` values returned by `request` supersede an owned local `blob:` URL, or upon explicit removal of rejected items, reset or unmount, Upload revokes its owned `blob:` URLs automatically; external URLs are never revoked. Built-in preview retains its own URL ownership until closing and does not close another component's later preview.

Cancellation (`abort()`, replacement, reset, unmount or KeepAlive deactivation) covers `before-upload` and aborts the active `request`'s `AbortController` (`context.signal`). Subsequent `AbortError` rejections, late resolutions or `onProgress` calls from an aborted attempt are ignored and never overwrite `canceled` with `error` or `success`. Retrying or replacing a File under the same uid likewise invalidates old attempts. `before-read` and `before-upload` replacements recheck limits, and `max-total-size` counts accepted entries plus the current valid prepared batch/request only. Disabled/readonly block selection, removal, submission and other mutations; readonly allows preview/download. KeepAlive deactivation cancels active preparation and upload requests; reactivation allows new operations.

## Types

```ts
import {
  Upload,
  type UploadProps,
  type UploadInstance,
  type UploadFileItem,
} from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-upload-action-size` | `var(--mp-sys-control-touch-target)` | `height`, `width` |
| `--mp-upload-color-active` | `var(--mp-sys-color-action-primary)` | `accent-color`, `border-color` |
| `--mp-upload-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-upload-border-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-upload-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-upload-card-size` | `calc(var(--mp-sys-control-height-md) * 2)` | `height`, `min-height`, `width` |
| `--mp-upload-disabled-opacity` | `0.56` | `opacity` |
| `--mp-upload-duration-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background` |
| `--mp-upload-duration-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-upload-duration-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-upload-duration-padding` | `var(--mp-sys-space-1) var(--mp-sys-space-2)` | `padding` |
| `--mp-upload-duration-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-upload-error-color` | `var(--mp-sys-color-content-danger)` | `border-color`, `color` |
| `--mp-upload-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-upload-gap` | `var(--mp-sys-space-4)` | `gap` |
| `--mp-upload-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-upload-item-min-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-upload-item-padding` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-upload-progress-height` | `var(--mp-sys-space-2)` | `height` |
| `--mp-upload-secondary-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-upload-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color` |
| `--mp-upload-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color` |
| `--mp-upload-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-upload-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-color` |
| `--mp-upload-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color` |
| `--mp-upload-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-color` |
| `--mp-upload-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color` |
| `--mp-upload-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-upload-thumb-size` | `var(--mp-sys-control-height-lg)` | `height`, `width` |
| `--mp-upload-trigger-draggable-min-height` | `calc(var(--mp-sys-control-height-md) * 2)` | `min-height` |
| `--mp-upload-trigger-min-height` | `var(--mp-sys-control-height-md)` | `min-height` |
| `--mp-upload-trigger-padding-horizontal` | `var(--mp-sys-space-6)` | `padding-inline` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-upload-action-size: var(--mp-sys-control-touch-target);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
