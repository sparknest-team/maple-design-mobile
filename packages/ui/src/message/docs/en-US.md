# Message

duration controls display time; 0 keeps the message open, and only finite positive values schedule automatic closing. Hover preserves remaining time. KeepAlive reactivation starts a full configured duration, while deactivation or unmounting cancels the old timer.

### Description

Displays lightweight, nonmodal global feedback without locking scrolling or blocking page interaction.

## Basic examples

### Function Calls

```demo
../example/demos/function-call.en-US.vue
```

## Appearance and states

### Statuses


The standard statuses are `default / primary / info / success / warning / danger`. The convenience method is named `error`, while the component receives `status="danger"`. Call `Message(...)` for a default message; there is no `normal` alias.

```demo
../example/demos/type.en-US.vue
```

### Visual variants

The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

Exceptions from close/closed notification callbacks do not retain closed entries or empty manager hosts. Resource cleanup is independent of callback execution.

```demo
../example/demos/variant.en-US.vue
```

### Appearance combinations

Enable the loading icon to set its display time in seconds. The example starts at 3 seconds. Enter 0 to keep the message open. The example converts seconds to milliseconds for the duration option. Turn on the overlay to block background clicks with either a regular or a loading message. Opacity ranges from 0 (transparent) to 1 (opaque) and starts at 0.6.

Use this example for immediate feedback after an action. Adjust variant, status and compare the component with the same data. Keep the content unchanged while comparing the available settings.

```demo
../example/demos/appearance-lab.en-US.vue
```

## Content and presentation

### Component Usage

`Message.Component` forwards `id`, `class`, `style`, `aria-*` and native event listeners to its actual `role="alert"` region: the Cedar message root or the Maple inner visible panel. Each attribute is applied once. Required internal roles and classes remain; component lifecycle listeners such as `open` are not bound as DOM listeners. Native attributes update with the parent in both inline and Teleport modes. `dir` continues to determine reading direction. A function service `id` identifies the message for updates and is separate from a component native DOM `id`.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Content, icons and close-button spacing follow reading order. Direction changes do not alter message type, timers or closing. Programmatic calls use explicit configuration or document direction.

```demo
../example/demos/component-call.en-US.vue
```

## API

### Message Options

| Prop | Description | Type | Default |
| ----------------------- | ---------------------------------- | ------------------------------------------------------------ | --------------- |
| `open` | Controlled visibility Supports `v-model:open`. | `boolean` | `false` |
| `id` | Unique id in one queue | `string \| number` | Automatically generated |
| `status` | Semantic status | `default \| primary \| info \| success \| warning \| danger` | `default` |
| `loading` | Show a spinner in place of the built-in status icon. Color still follows status. | `boolean` | `false` |
| `overlay` | Show a backdrop that blocks background clicks. Applies to all messages. | `boolean` | `false` |
| `overlayClass` | Custom backdrop class. | `string` | `undefined` |
| `overlayStyle` | Custom backdrop style. The default theme uses black at 60% opacity. | `CSSProperties` | `undefined` |
| variant | Visual emphasis | `default \| standard \| text \| outline \| tonal` | `default` |
| `position` | Region of the message itself in the viewport: top/center/bottom, default top. Not positioned relative to a trigger | `top \| center \| bottom` | `top` |
| `content` | Content | `MessageContent` | - |
| `icon` | Custom icon | `MessageContent` | - |
| `action` | Actions | `MessageContent` | - |
| `duration` | Auto-close duration in ms; `0` disables automatic closing | `number` | `3000` |
| `showIcon` | All statuses show an icon by default. Set to `false` to hide it. | `boolean` | `true` |
| `closable` | Show the close button | `boolean` | `false` |
| `pauseOnHover` | Pause while hovered | `boolean` | `false` |
| `resetOnUpdate` | Restart duration after an id update | `boolean` | `false` |
| `closeButtonAriaLabel` | Close button label | `string` | `Close message` |
| `popupContainer` | Portal container | `string \| HTMLElement \| false` | `body` |

Function options additionally accept `onOpen / onOpened / onClose / onClosed`. Close callbacks receive the current `id`.

### Message Events

| Event | When it fires | Listener arguments |
| --- | --- | --- |
| `update:open` | The message requests dismissal with false. | `open: boolean` |
| `open` | The enter transition starts. | None |
| `opened` | The enter transition finishes. | None |
| `close` | The leave transition starts. | None |
| `closed` | The leave transition finishes. | None |

`update:open`, `open`, `opened`, `close`, and `closed`, emitted once per visibility cycle. When an initially open message hydrates, it skips the initial enter animation and emits `opened` after `open` on mount.

When the message reopens, it emits `opened` from Vue’s `after-enter` hook. If the browser delays animation frames, the final visual state can appear after this event.

### Message Methods

| Method | Description |
| ------------------------------------------------- | ------------------------ |
| `Message(options \| string)` | Open a default message |
| `Message.primary/info/success/warning/error(...)` | Open a message with the corresponding status |
| `Message.loading(...)` | Sets `loading: true` and defaults to `duration: 0`. |
| `Message.clear(position?)` | Clear all messages or a specified position |
| `Message.setDefaultOptions(options)` | Set defaults for subsequent calls |
| `Message.resetDefaultOptions()` | Restore defaults |

Returns `{ close() }`; repeated calls do not repeat closing. A handle owns a specific message item: it remains valid for same-id updates of that item, but cannot close a new item after the old item completed leaving and its id was reused.

The optional second appContext argument applies to each message: injections, registered components, global properties and error handling use that application context. It does not capture a local Provider at the call site. Applications still share one queue and chronological stack per target/position; Message.clear continues clearing across applications. Each call uses its explicit context, then the current install default. An update with no available context retains the existing item scope. Switching a same-id item to another available context remounts its presentation and restarts its duration while keeping its business handle valid; other items keep their presentation and timers.

`Message.Component` retains its real Props and instance types. Its `restartTimer()` instance method resets only while active, open and resetOnUpdate=true. It is not a service-handle method; while hover-paused, it resets only the saved remaining duration.

| Component instance method | Description |
| ---- | ---- |
| restartTimer() | Reset the current duration, subject to active, open, resetOnUpdate and hover-pause state |

`MessageContent` is `VNodeChild | (() => VNodeChild)`: text, numbers, empty boolean children, VNodes, nested child arrays and synchronous render functions. Arbitrary plain objects and asynchronous tasks are not renderable content. content, icon and action share this protocol; local slots take precedence. Numeric zero renders as text in the content, icon and action regions.

duration must be finite and nonnegative. Negative values, NaN and Infinity do not schedule automatic closure and trigger development prop validation. Zero stays open; restartTimer follows the same rules.

### Message Slots

| Slot | Description | Arguments |
| --- | --- | --- |
| `default` | Message content. | — |
| `icon` | Message icon. | — |
| `action` | Message action. | — |

A teleported Message keeps its placement and actions through its leave transition when a Card is expanded. Standalone messages center horizontally. The message queue uses `--mp-message-margin` for spacing between items.

Messages automatically stay above active popups in the current document and track newly opened popups and explicit `zIndex` changes. They do not take over dialog focus or Esc handling. `--mp-message-z-index` sets the minimum message stacking level. Custom mount containers must still avoid ancestor stacking contexts and clipping constraints.

## Types

```ts
import { Message, type MessageProps, type MessageInstance } from '@maple-design/ui-vue'
```

## CSS Variables

Colors use `--mp-message-{variant}-{status}-{bg|content-color|icon-color|border-color|close-color}`. bg sets the panel; content-color sets body/actions without separate styling; icon-color sets status icons; border-color sets borders; close-color sets close buttons. Custom backgrounds require checking all three foregrounds. Geometry retains platform density. Variables must affect actual Teleport-container ancestors.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-message-action-margin` | `0 8px` | `margin` |
| `--mp-message-border-radius` | `4px` | `border-radius` |
| `--mp-message-box-shadow` | `0 4px 12px rgba(0, 0, 0, 0.2)` | `box-shadow` |
| `--mp-message-close-border-radius` | `50%` | `border-radius` |
| `--mp-message-close-margin-right` | `4px` | `margin-inline-end` |
| `--mp-message-close-size` | `32px` | `height`, `width` |
| `--mp-message-content-padding` | `14px 16px` | `padding` |
| `--mp-message-focus-outline-offset` | `-4px` | `outline-offset` |
| `--mp-message-focus-outline-width` | `2px` | `outline` |
| `--mp-message-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-message-icon-font-size` | `20px` | `font-size` |
| `--mp-message-icon-margin` | `0 8px` | `margin` |
| `--mp-message-margin` | `6px 24px` | `margin` |
| `--mp-message-text-danger-bg` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-text-danger-close-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-danger-content-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-danger-icon-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-text-default-bg` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-default-border-color` | `transparent` | `border-color` |
| `--mp-message-text-default-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-default-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-default-icon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-text-info-bg` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-primary-bg` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-info-border-color` | `transparent` | `border-color` |
| `--mp-message-text-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-text-info-close-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-primary-close-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-info-content-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-primary-content-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-info-icon-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-text-primary-icon-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-text-success-bg` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-success-border-color` | `transparent` | `border-color` |
| `--mp-message-text-success-close-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-success-content-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-success-icon-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-text-warning-bg` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-message-text-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-text-warning-close-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-text-warning-content-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-text-warning-icon-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-default-danger-bg` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-message-default-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-default-danger-close-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-danger-content-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-danger-icon-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-default-bg` | `var(--mp-color-black)`<br>`rgb(var(--mp-gray-9))` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-message-default-default-border-color` | `transparent` | `border-color` |
| `--mp-message-default-default-close-color` | `var(--mp-sys-color-content-on-dark)`<br>`var(--mp-sys-color-content-on-bright)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-message-default-default-content-color` | `var(--mp-sys-color-content-on-dark)`<br>`var(--mp-sys-color-content-on-bright)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-message-default-default-icon-color` | `var(--mp-sys-color-content-on-dark)`<br>`var(--mp-sys-color-content-on-bright)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-message-default-info-bg` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-message-default-primary-bg` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-message-default-info-border-color` | `transparent` | `border-color` |
| `--mp-message-default-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-default-info-close-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-primary-close-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-info-content-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-primary-content-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-info-icon-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-primary-icon-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-success-bg` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-message-default-success-border-color` | `transparent` | `border-color` |
| `--mp-message-default-success-close-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-success-content-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-success-icon-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-warning-bg` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-message-default-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-default-warning-close-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-warning-content-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-default-warning-icon-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-message-tonal-danger-bg` | `color-mix(in srgb, var(--mp-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-danger) 18%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-message-tonal-danger-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-danger-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-danger-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-danger-icon-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-message-tonal-default-bg` | `color-mix(in srgb, var(--mp-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-content-on-dark) 12%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-message-tonal-default-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-default-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-default-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-default-icon-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-bg` | `color-mix(in srgb, var(--mp-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-info) 18%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-message-tonal-primary-bg` | `color-mix(in srgb, var(--mp-sys-color-action-primary) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-action-primary) 18%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-message-tonal-info-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-primary-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-info-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-primary-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-primary-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-info-icon-color` | `var(--mp-sys-color-content-info)` | `color` |
| `--mp-message-tonal-primary-icon-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-message-tonal-success-bg` | `color-mix(in srgb, var(--mp-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-success) 18%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-message-tonal-success-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-success-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-success-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-success-icon-color` | `var(--mp-sys-color-content-success)` | `color` |
| `--mp-message-tonal-warning-bg` | `color-mix(in srgb, var(--mp-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--mp-sys-color-status-warning) 18%, transparent)` (`:root[maple-theme='dark']`) | `background-color` |
| `--mp-message-tonal-warning-border-color` | `transparent` | `border-color` |
| `--mp-message-tonal-warning-close-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-warning-content-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-message-tonal-warning-icon-color` | `var(--mp-sys-color-content-warning)` | `color` |
| `--mp-message-transition-distance` | `-12px` | `transform` |
| `--mp-message-transition-duration` | `150ms` | `transition` |
| `--mp-message-transition-timing-function` | `var(--mp-cubic-bezier)` | `transition` |
| `--mp-message-viewport-padding` | `24px` | `max-width` |
| `--mp-message-width` | `256px` | `width` |
| `--mp-message-wrapper-margin-bottom` | `5%` | `bottom` |
| `--mp-message-wrapper-margin-top` | `5%` | `top` |
| `--mp-message-z-index` | `2000` | `z-index` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-message-border-radius: 4px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
