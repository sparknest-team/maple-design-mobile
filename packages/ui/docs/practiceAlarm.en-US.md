# Alarms and tickets

A touch-first dispatch console for field engineers: urgent P0 notice banner, left-swipe ticket acceptance, and a bottom popup for photo evidence and reassignment.

## Recommended components

- **Alert banner and swipe queue**: `NoticeBar` + `Tabs` + `SwipeCell` + `Card`
- **Field resolution sheet**: `Popup` + `PeopleSelect` + `Upload` + `Timeline`

```demo
./practices-examples/alarm/basic.en-US.vue
```

## Use the example in your app

Copy this standalone Vue 3 SFC into a project with `@maple-design/ui-vue` installed. Connect ticket actions and uploads to your mobile ticketing API.
