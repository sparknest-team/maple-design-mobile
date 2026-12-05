# Cascader

Choose from a hierarchy such as regions or departments.

## Select a region

### Save the full path

Select West Lake District to see the province, city and district codes in the bound value.

```demo
../example/demos/en-US/placeholder.vue
```

### Save the leaf value

The bound value holds the final code. Enable `path-mode` if different branches can contain the same code.

```demo
../example/demos/en-US/placeholder-path-mode.vue
```

### Multiple selection and confirmation

Use the checkbox to select an item and its label to open the next level. In a multiple-selection popup, confirm to save or cancel to keep the previous value.

```demo
../example/demos/en-US/placeholder-multiple.vue
```

## Search and editing

### Search along a path

Search matches labels along each path. Set `:search-fields="['label', 'value']"` to search both labels and codes.

```demo
../example/demos/en-US/case-sensitive.vue
```

### Open from the icon

Limit opening to the icon when users need to select and copy the field text.

After opening, press Down to enter the options. Use Up and Down to move, Left and Right to navigate levels in reading order, Space to select and Tab to leave. In the search box, Left and Right move the caret. Buttons and links inside a custom option remain independently operable.

When using search in Shadow DOM, set `:popup-container="false"` to render the popup in the same root as the input for `aria-controls` and single-search `aria-activedescendant`.

```demo
../example/demos/en-US/open-trigger-target.vue
```

### Disabled, read-only and error states

```demo
../example/demos/en-US/state-lab.vue
```

### Position the popup

Use `trigger-props` for placement and offset, and `v-model:open` to control visibility.

```demo
../example/demos/en-US/passthrough-options.vue
```

## Async data and standalone panels

### Load children on demand

Call `done(children)` when children arrive. On failure call `done()` so the user can expand the group to retry.

```demo
../example/demos/en-US/load-more.vue
```

### Display device names for saved IDs

Load the options after setting the saved path. Map the label, ID and children from the response with `field-names`.

```demo
../example/demos/en-US/async-devices.vue
```

### Standalone selection panel

Embed the options directly in the page. Switch the selection and path modes to compare the bound values.

```demo
../example/demos/en-US/panel-review.vue
```

### Field appearance

```demo
../example/demos/en-US/appearance-lab.vue
```

## API

### Cascader Props

| Prop | Description | Type | Default |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ |
| need-confirm | Applies only to overlay editing. Single selection commits and closes on choice by default; true keeps a draft until confirmation. Multiple selection defaults to confirmation. Submission still runs form validation and before-commit; rejection keeps the editor open. | `boolean` | Single `false`; multiple `true` |
| `model-value` | Controlled selected value; supports v-model | `CascaderBaseValue` | `undefined` |
| `default-value` | Initial uncontrolled selection; read once | `CascaderBaseValue` | Single: `undefined` with path-mode, otherwise `''`; multiple: `[]` |
| `open` | Controlled open state; supports v-model:open | `boolean` | `undefined` |
| `default-open` | Initial uncontrolled open state; read only at initialization | `boolean` | `false` |
| `open-trigger-target` | Pointer opening area: field includes the whole field; icon uses only the suffix trigger. Clear/remove actions are excluded; explicit keyboard opening and controlled open remain available. | `'field' \| 'icon'` | `'field'` |
| `input-value` | Controlled search text, independent of selection; supports v-model:input-value | `string` | `undefined` |
| `default-input-value` | Initial uncontrolled search text, independent of selection; read only at initialization | `string` | `''` |
| `multiple` | Multiple selection; enables search by default | `boolean` | `false` |
| `size` | Supports all five sizes; inherits group/form settings | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `md` |
| `variant` | filled, outline, standard; inherits InputGroup | `FieldDecoratorVariant`<br>`'filled' \| 'outline' \| 'standard'` | `outline` |
| `disabled` | Disabled state; explicit values override inherited Form / Group state | `boolean` | `undefined` |
| `readonly` | Read-only state; explicit values override inherited Form / Group state | `boolean` | `undefined` |
| `error` | Error state; explicit values override inherited Form / Group state | `boolean` | `undefined` |
| `placeholder` | Placeholder | `string` | `—` |
| `hint` | Enable the floating hint | `boolean` | `false` |
| `line` | Show the underline in the standard variant | `boolean` | `true` |
| `text-color` | Custom per-instance text color; prefer tokens for static themes | `string` | `—` |
| `focus-color` | Custom per-instance focused color; prefer tokens for static themes | `string` | `—` |
| `blur-color` | Custom per-instance unfocused color; prefer tokens for static themes | `string` | `—` |
| `loading` | Loading pauses selection, clearing, tag removal and confirmation; retains values while search and closing remain available. | `boolean` | `false` |
| `loading-mode` | Field loading presentation: default indicator or bottom indeterminate line. | `default / line` | `default` |
| `search-fields` | Fields used by built-in path search; defaults to label; custom filtering callbacks take precedence. | `readonly OptionSearchField[]`<br>`OptionSearchField: 'label' \| 'value'` | `['label']` |
| `read-pretty` | Common pure-reading state, inherited from FormItem / Form when omitted; independent of readonly and disabled. | `boolean` | `undefined` |
| `empty-value` | Clear output override; does not change empty-value recognition. | `CascaderProps['emptyValue']` | `undefined` |
| `before-commit` | Before confirmation, calls ({ value, previousValue }, done, { signal }); complete with a boolean, Promise or done; synchronous undefined waits for done. | `BeforeFieldCommit` | `undefined` |
| `show-tags` | Show tags; false displays separated text | `boolean` | `true` |
| `separator` | Separator when show-tags=false | `string` | `,` |
| `text-align` | Physical text alignment: left / center / right. When omitted, inherits FormItem content-align; standalone fields default to logical start | `'left' \| 'center' \| 'right'` | `-` |
| `max-tag-count` | Finite nonnegative integer; 0 leaves the displayed tag count unlimited. | `number` | `0` |
| `tag-nowrap` | Keep tags on one line with ellipsis and preserved removal icons; overflow scrolls horizontally; hover, focus or tap truncated text to preview it | `boolean` | `false` |
| `popup-container` | Selector, element, element resolver, or false for inline rendering | `PopupContainer` | `—` |
| `trigger-props` | Menu Trigger props; field owns open state | `TriggerProps` | `—` |
| `virtual-list-props` | Virtual list options for Menu and List | `VirtualListProps` | `—` |
| `search-delay` | Finite nonnegative search debounce delay in milliseconds. | `number` | `500` |
| `format-label` | Format selected labels; use label slot for VNodes | `function` | `—` |
| `clearable` | Allow clearing; preserve disabled selections | `boolean` | `false` |
| `options` | Tree options; leaf values must be unique in scalar mode; paths distinguish branches | `CascaderOption[]` / `(query, { signal }) => Array / Promise` | `undefined` |
| `field-names` | Map value, label, disabled, children, isLeaf, tagProps, render | `CascaderFieldNames` | `—` |
| `path-mode` | Return a complete path instead of a node value | `boolean` | `false` |
| `check-strictly` | Allow parent selection; unlink parent/child checks | `boolean` | `false` |
| `filterable` | Enable search | `boolean` | `Single: false; multiple: true` |
| case-sensitive | Case-sensitive built-in filtering; custom filters take priority | boolean | false |
| `filter-option` | Receives query and raw node | `(input, option) => boolean` | `—` |
| `expand-trigger` | Menu / List expansion: click or hover | `string` | `click` |
| `expand-child` | Expand to first child | `boolean` | `false` |
| `load-more` | Load children asynchronously; call done(children), or done() to allow retry | `(option, done) => void` | `—` |
| `fallback-option` | Display unresolved values | `boolean or (value) => { value, label }` | `true` |
| `search-option-only-label` | Show node label only in search results | `boolean` | `false` |
| `auto-fit-popup-width` | Match Menu width to field | `boolean` | `false` |
| `edit-mode` | Field presentation; inherits FormItem / Form when omitted. | `direct / popup` | `popup` |
| `popup-props` | Popup appearance; open state, bottom placement and mounting are owned by the extension | `PopupProps` | `{}` |
| `empty-values` | Values treated as empty | `readonly unknown[]` | Inherited |
| `empty-text` | Empty text in read-pretty mode | `string` | `'-'` |

### Cascader Events

| Name | Description | Parameters |
| --- | --- | --- |
| `update:modelValue / change` | Commit a selection | `value` |
| `update:open / open-change` | Request opening or closing | `open` |
| `update:inputValue / input-value-change` | Search text changes | `text` |
| `search` | Run a search | `text` |
| `clear` | Clear the selection | `event` |
| `focus / blur` | Field gains or loses focus | `event` |
| `keydown` | Key press. Call preventDefault() to override handling | `event` |
| `load-error` | Root options failed to load | `error` |

### Cascader Methods

| Name | Description | Returns |
| --- | --- | --- |
| `focus()` | Focus the field | `void` |
| `blur()` | Blur the field | `void` |
| `refresh()` | Reload async options and keep the current open state | `Promise<void>` |

### Cascader Slots

| Name | Description | Parameters |
| --- | --- | --- |
| `option` | Render an option. data.raw contains the original data | `{ data }` |
| `label` | Render a selected label | `{ data }` |
| `selected` | Replace the selection display | — |
| `read` | Read-pretty display | `{ value, text }` |
| `prefix / suffix` | Content before or after the field | — |
| `empty` | Empty options content | — |
| `clear-icon` | Clear icon | `{ clear }` |
| `arrow-icon` | Expand icon | `{ focus, menuOpen }` |
| `loading-icon / search-icon` | Loading or search icon | — |

### CascaderPanel Props

| Parameter | Description | Type | Default |
| ------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------: |
| path-mode | Return a complete path instead of a node value | `boolean` | `false` |
| multiple | Multiple selection; enables search by default | `boolean` | `false` |
| model-value **(v-model)** | Bound value | `CascaderPanelProps['modelValue']` | `-` |
| default-value | Default value (uncontrolled state) | `CascaderPanelProps['modelValue']` | `'' \| undefined \| []` |
| options | Tree options; leaf values must be unique in scalar mode; paths distinguish branches | `CascaderOption[]` | `[]` |
| expand-trigger | Menu / List expansion: click or hover | `string` | `'click'` |
| check-strictly | Allow parent selection; unlink parent/child checks | `boolean` | `false` |
| load-more | Load children asynchronously; call done(children), or done() to allow retry | `(  option: CascaderOption,  done: (children?: CascaderOption[]) => void) => void` | `-` |
| field-names | Customize fields in `CascaderOption`; when option `value` is an object, `value` is also used as the key property | `CascaderFieldNames` | `-` |
| expand-child | Expand to first child | `boolean` | `false` |

### CascaderPanel Events

| Name | Description | Parameters |
| --- | --- | --- |
| `update:modelValue / change` | Panel selection changes | `CascaderPanelProps['modelValue']` |

### CascaderPanel Slots

| Slot | Description | Prop |
| ------ | :------------------: | ---- |
| empty | Content displayed when no options are available | - |

## Types

```ts
import {
  Cascader,
  CascaderPanel,
  type CascaderProps,
  type CascaderInstance,
  type CascaderPanelProps,
  type CascaderPanelInstance,
} from '@maple-design/ui-vue'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-cascader-checkbox-bg-hover` | `var(--mp-color-fill-3)` | `background-color` |
| `--mp-cascader-font-item-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-cascader-item-bg-active` | `transparent` | `background`, `background-color` |
| `--mp-cascader-item-bg-disabled` | `transparent` | `background-color` |
| `--mp-cascader-item-bg-disabled-active` | `var(--mp-color-fill-2)` | `background-color` |
| `--mp-cascader-item-bg-hover` | `var(--mp-color-fill-2)` | `background`, `background-color` |
| `--mp-cascader-item-check-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-check-size` | `var(--mp-sys-font-size-md)` | `height`, `width` |
| `--mp-cascader-item-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-cascader-item-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-cascader-item-text-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-cascader-item-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-disabled-active` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-cascader-item-text-color-hover` | `var(--mp-cascader-item-text-color)` | `color` |
| `--mp-cascader-margin-checkbox-right` | `var(--mp-sys-space-4)` | `margin-inline-end` |
| `--mp-cascader-margin-item-icon-left` | `var(--mp-sys-space-5)` | `margin-inline-start` |
| `--mp-cascader-option-min-width` | `100px` | `min-width` |
| `--mp-cascader-padding-item-left` | `var(--mp-sys-space-5)` | `padding-inline-end`, `padding-inline-start` |
| `--mp-cascader-padding-item-right` | `var(--mp-sys-space-5)` | `margin-inline-end`, `padding-inline-end` |
| `--mp-cascader-panel-column-max-height` | `200px` | `max-height` |
| `--mp-cascader-panel-column-min-width` | `120px` | `min-width` |
| `--mp-cascader-popup-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-cascader-popup-box-shadow` | `0 4px 10px rgba(0, 0, 0, 0.1)` | `box-shadow` |
| `--mp-cascader-popup-color-border` | `var(--mp-color-fill-3)` | `border`, `border-inline-end`, `border-top` |
| `--mp-cascader-popup-max-height` | `200px` | `height` |
| `--mp-cascader-popup-padding-vertical` | `var(--mp-sys-space-2)` | `padding`, `padding-block-end` |
| `--mp-cascader-size-item-height` | `36px` | `height`, `line-height` |
| `--mp-cascader-size-item-icon` | `12px` | `height`, `width` |
| `--mp-cascader-slide-margin` | `120px` | `margin-inline-start` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-cascader-font-item-size: var(--mp-sys-font-size-md);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. After Teleport, ordinary CSS variables inherit from the actual mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
