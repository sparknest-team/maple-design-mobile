# Textarea

Native inputs always use `autocomplete="off"`; native attribute bags cannot enable autofill.

### Introduction

A multiline plain-text editor for comments, feedback, and other longer content.

## Basic examples

### Basic usage and value models

Use `v-model` for a controlled value and `default-value` for an uncontrolled initial value.

`v-model.trim` follows Vue model event rules: `update:modelValue` is trimmed during input, while `input` reports the original text after length normalization. An uncontrolled editor may retain surrounding whitespace while editing and normalizes its local display on commit; committing does not repeat the same model proposal already reported. Controlled display follows the final parent value, and `change` still denotes a commit.

Default length counts UTF-16 code units (an emoji usually uses 2). Default truncation never splits a valid surrogate pair; a character that does not fit is omitted entirely. For grapheme-cluster counting and slicing, provide matching `word-length` and `word-slice` functions; custom slicing remains application-controlled.

```demo
../example/demos/en-US/demo-1.vue
```

## Appearance and states

### Hint


```demo
../example/demos/en-US/demo-3.vue
```

### Sizes

```demo
../example/demos/en-US/demo-4.vue
```

### States

```demo
../example/demos/en-US/demo-6.vue
```

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for notes and multi-line descriptions. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

The textarea inherits source `dir`, aligns text to inline start and its counter to inline end. Runtime direction changes retain the native editor, focus and selection; native caret and newline keys keep their meanings.

```demo
../example/demos/appearance-lab.en-US.vue
```

## Content and presentation

### Length and resize


```demo
../example/demos/en-US/demo-5.vue
```

`max-length` accepts a finite nonnegative number or `{ length, errorOnly? }`; `0` means unlimited. Object `length` follows the same numeric constraint and `errorOnly` is an optional boolean. Invalid values use Vue prop-validation diagnostics and fall back to no limit; null is treated as unset. Default slicing counts UTF-16 code units. Supply `word-length / word-slice` together for custom counting and slicing.

## Interaction and control

### Interaction states


Use this example for notes and multi-line descriptions. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

Clearing in the popup updates the bound value when you confirm. Cancel keeps the original value.

Set `edit-mode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

FormItem validates the candidate first and keeps editing open on failure; before-commit approval runs after validation succeeds. See the property section above for approval parameters and completion rules.

`open / default-open / update:open / open-change` control and report editor visibility; `#read="{ value, text }"` customizes reading content. See Form for composed examples.

`--mp-field-caret-color` defaults to `currentColor` and sets shared caret color. `--mp-textarea-caret-color` overrides this component, default `var(--mp-field-caret-color)`.

```demo
../example/demos/state-lab.en-US.vue
```

### Auto Size

Auto sizing converts the measured box to the actual CSS box model, counting padding and the top/bottom borders once. Explicit `minRows / maxRows` override the theme minimum; excess content scrolls within the row cap. Turning auto size off restores native height and the platform resize default. Compare both box models, fill six lines, and switch the cap.

```demo
../example/demos/en-US/auto-size.vue
```

### Body and event contract

Input notifies input → update:modelValue. Clearing notifies clear → input → update:modelValue → change once each, with one corresponding Form notification. Clearing is blocked while readonly, disabled or composing. Rejected controlled proposals restore the native content, including input types without cursor APIs.

```demo
../example/demos/en-US/body-contract.vue
```

## Value model and interaction

### Dynamic empty values

Changing empty-value (including its factory) affects the next clear operation. Changing empty-values reformats the existing model without emitting a model update. Direct clear publishes immediately; deferred clear remains a draft until confirmation.

```demo
../example/demos/empty-policy.en-US.vue
```

## Composition input

IME composition preserves the native text being entered; external model updates do not replace it before composition completes. Existing formatting and controlled-owner acceptance apply after completion. Queued restoration from an earlier input cannot replace the text or caret of a later edit or composition. Length limits and modifiers retain their existing post-composition input/commit timing.

## Sizing and native methods

size supports five FieldDecorator densities: xs/sm/md/lg/xl. rows, auto-size and Textarea tokens still control textarea height/text metrics. Cedar allows manual resize by default; Maple does not. InputGroup/Form state is inherited, with explicit child values taking precedence. Exposes focus(options?), blur(), select() and textareaRef.

`TextareaProps`、`TextareaVariant`、`TextareaMaxLength`、`TextareaAutoSize`、`TextareaEmits`、`TextareaSlots`、`TextareaExpose`、`TextareaInstance`。

Native methods: `focus(options?: FocusOptions)`, `blur()`, `select()`; `textareaRef` is the native element.

## API

### Textarea Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| empty-value | Clear output; omission clears to an empty string and manual deletion is unchanged | `string \| null \| (() => string \| null)` | `undefined` |
| model-value | Controlled value | `string \| null` | `-` |
| model-modifiers | `v-model` modifiers; supports `trim` | `object` | `{}` |
| default-value | Uncontrolled initial value; read only at creation, never written into the parent | `string` | `''` |
| placeholder | Placeholder or floating hint text | `string` | `-` |
| disabled | Whether disabled | `boolean` | `false` |
| readonly | Whether readonly | `boolean` | `false` |
| variant | `filled`, `outline`, or `standard` | `string` | `outline` |
| size | `xs`, `sm`, `md`, `lg`, or `xl` | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `md` |
| error | Show the error state | `boolean` | `false` |
| max-length | Finite nonnegative length or `{ length, errorOnly? }`; 0 is unlimited; invalid values diagnose and fall back to no limit | `number \| object` | `0` |
| show-word-limit | Show the character counter | `boolean` | `false` |
| clearable | Show a persistent clear icon while editable and nonempty | `boolean` | `false` |
| word-length | Custom length calculator | `function` | `-` |
| word-slice | Custom truncation function | `function` | `-` |
| aria-label | Accessible label | `string` | `-` |
| autofocus | Focus automatically after mount | `boolean` | `false` |
| enterkeyhint | Mobile enter-key hint | `string` | `-` |
| hint | Use the placeholder as a floating hint | `boolean` | `false` |
| line | Show the border or bottom separator | `boolean` | `true` |
| text-color | Text color | `string` | `-` |
| focus-color | Focus color | `string` | `-` |
| blur-color | Blur color | `string` | `-` |
| rows | Positive integer native rows, including numeric strings; invalid values diagnose and restore native default rows. Theme constraints still affect visual height | `string \| number` | Native default `2` |
| resize | Allow vertical resizing; ignored while a valid automatic-height policy is active | `boolean` | `false` |
| auto-size | Automatic height; row budgets must be positive and finite, with minRows no greater than maxRows. Invalid configurations diagnose and disable measurement | `boolean \| { minRows?: number; maxRows?: number }` | `false` |
| edit-mode | Editor mode; inherits FormItem/Form | `direct / popup` | `undefined` |
| read-pretty | Reading presentation; inherits FormItem/Form | `boolean` | `undefined` |
| empty-values | Empty-value recognition set; an explicit value replaces the inherited set. [Empty value rules](/en-US/guide/empty-values/) | `readonly unknown[]` | Inherited component-family policy |
| empty-text | Empty reading text; inherits FormItem/Form | `string` | `'-'` |
| before-commit | Deferred save approval: (payload, done, context) | `BeforeFieldCommit` | `undefined` |
| open | Controlled editor visibility in deferred modes | `boolean` | `undefined` |
| default-open | Uncontrolled initial editor visibility; creation-only | `boolean` | `false` |
| popup-container | Deferred editor portal target; false renders in place | `PopupContainer` | `undefined` |
| loading | Manual loading presentation; remains editable | `boolean` | `false` |
| loading-mode | Loading indicator style. Use default for the spinner or line for a progress line beneath the field. Loading does not implicitly disable editing or change readonly. Set those states separately. | `default / line` | `default` |

`rows` accepts a positive integer or a numeric string convertible to one. Invalid values use Vue prop-validation diagnostics and restore native default `rows`. `auto-size` minRows/maxRows accept positive finite line-height multiples, including fractions; minRows must not exceed maxRows. Invalid objects disable automatic measurement and clear its previous calculated styles. Null is treated as unset.

`before-commit(payload, done, context)` approves saving. Payload contains `{ value, previousValue }`; context provides `signal`. Synchronous void waits for done; true, done(), or fulfilled `Promise<void>` allows saving. False, done(false), `Promise<false>`, throwing, or rejection cancels. Ordinary events only notify and do not await Promises; the DOM source of `change` may be absent.

### Textarea Events

| Event | Description | Arguments |
| --- | --- | --- |
| update:modelValue | Model update proposal during input, clearing, or confirmed saving | `value: string \| null` |
| update:open | Editor visibility request | `open: boolean` |
| open-change | Editor visibility change notification | `open: boolean` |
| input | Length-normalized user input, emitted after composition completes | `value: string, event: Event` |
| change | Commit on blur, clear, or deferred saving; the source event is optional | `value: string \| null, event?: Event` |
| keydown | Native keyboard notification; Enter keeps its newline behavior in direct mode | `event: KeyboardEvent` |
| clear | Clear request, followed by input, model update, and change notifications | `event: Event` |
| focus | Native editor receives focus | `event: FocusEvent` |
| blur | Native editor loses focus | `event: FocusEvent` |

Deferred `change` preserves the real confirmation event when available (for example, the save button). Programmatic editor handoff has no DOM event, so its second argument is optional. The event target can be the confirmation control rather than the input. `change` is a notification: its returned Promise is not awaited; use `before-commit` to approve asynchronous saves.

### Textarea Slots

| Slot | Description | Prop |
| --- | --- | --- |
| read | Reading content with the raw value and formatted text | `{ value: string \| null; text: string }` |
| prefix | Prefix content | `-` |
| suffix | Suffix content | `-` |
| clear-icon | Clear icon or button | `{ clear(event?: Event): void }` |

### Textarea Methods

| Method | Description | Arguments |
| --- | --- | --- |
| focus | Focus the mounted editor | `focus(options?: FocusOptions): void` |
| blur | Blur the mounted editor | `blur(): void` |
| select | Select all text in the mounted editor | `select(): void` |
| textareaRef | Reference to the mounted native textarea | `HTMLTextAreaElement \| undefined` |

Public focus/blur methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

## Types

```ts
import { Textarea, type TextareaProps, type TextareaInstance } from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-textarea-caret-color` | `var(--mp-field-caret-color)` | `caret-color` |
| `--mp-textarea-counter-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-textarea-counter-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-textarea-counter-margin-top` | `var(--mp-sys-space-2)` | `margin-block-start` |
| `--mp-textarea-font-size` | `16px` | `font-size` |
| `--mp-textarea-height` | `auto` | `height` |
| `--mp-textarea-line-height` | `1.5` | `line-height` |
| `--mp-textarea-min-height` | `96px` | `min-height` |
| `--mp-textarea-padding-horizontal` | `0px` | `padding`, `padding-inline-end` |
| `--mp-textarea-padding-vertical` | `var(--mp-field-content-padding-vertical)` | `padding` |
| `--mp-textarea-placeholder-color` | `var(--mp-sys-color-content-secondary)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-textarea-caret-color: var(--mp-field-caret-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
