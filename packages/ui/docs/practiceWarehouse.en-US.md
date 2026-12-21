# Warehouse and asset flow

Handheld warehouse workflow for scanning battery or spare-part serial numbers, verifying outbound manifests, and logging packaging exceptions via `ActionSheet`.

## Recommended components

- **Scan and manual fallback**: `Search` + quick scan trigger button
- **Manifest progress**: `Grid` + `Statistic` + `Section` + `Cell`
- **Exception reporting**: `ActionSheet`

```demo
./practices-examples/warehouse/basic.en-US.vue
```

## Use the example in your app

Standalone Vue 3 SFC built with `@maple-design/ui-vue`. Wire `verifySn` to your camera barcode scanner or PDA hardware key event.
