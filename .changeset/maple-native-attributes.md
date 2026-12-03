---
'@maple-design/ui-vue': minor
'@maple-design/shared-vue': patch
'@maple-design/use-vue': patch
---

Move native attributes directly onto Input, InputNumber, AutoComplete, Search, Radio and Textarea. Replace the single-input `input-attrs` and `textarea-attrs` objects with direct bindings. FormItem accepts `for` to associate its label with a control.

For Trigger, Tooltip and Popover, put authored attributes on the trigger element. Use the `reference` slot and `bindReference(attributes)` for a nested trigger or a component that does not forward attributes to its trigger. This replaces the public `reference-attrs` prop and SSR HTML parsing.

Publish ES2019 JavaScript for ui-vue, shared-vue and use-vue. UI consumers no longer receive the Trigger dependency on parse5 and entities.

DateRange and TimeRange accept separate start and end placeholders and remove the per-input attribute bag. FormItem removes `label-attrs`; use `for` for label association and the label slot for custom content.
