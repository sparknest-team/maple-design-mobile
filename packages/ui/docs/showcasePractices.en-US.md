# Mobile business scenarios

Touch-native mobile workflows distilled from real field-operations, approval, warehouse, policy, and inspection pages. Every example uses Maple components exclusively.

```demo
./practices-examples/overview.en-US.vue
```

## Mobile design principles

1. **Replace desktop chrome with touch gestures**: Use `PullRefresh` for data reload, `SwipeCell` for row actions, bottom `Popup` / `ActionSheet` for contextual drawers, and `Cascader` instead of side-by-side directory trees.
2. **Single-column readability & thumb-zone CTAs**: Organize record attributes vertically with `Section` + `Cell`, and anchor primary actions inside `SafeArea` at the bottom.
3. **Field-ready capabilities**: Combine `Upload` for photo evidence, `Signature` for inspection sign-offs, `PeopleSelect` for reassignments, and barcode/SN verification.
