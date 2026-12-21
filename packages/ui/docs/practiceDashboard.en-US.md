# Operations dashboard

Review regional station metrics, online breakdowns, and shift to-dos on mobile with a top `NoticeBar` and native `PullRefresh`.

## Mobile best practices

- Cap KPI grids at 2 columns on phones so formatted numbers never wrap or truncate.
- Wrap the main scroll view in `PullRefresh` and clean up timers on unmount.

```demo
./practices-examples/dashboard/basic.en-US.vue
```

## Use the example in your app

Standalone Vue 3 SFC built with `@maple-design/ui-vue`.
