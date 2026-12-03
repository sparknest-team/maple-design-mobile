# Align Message appearance with Button

Button, Alert and Message share five variants: filled `default`, lightly tinted and bordered `standard`, borderless `text`, bordered `outline`, and tinted `tonal`. Explicit `solid` calls migrate to `default`, and `neutral` calls migrate to `text`. Omitting the Message variant selects the filled appearance.

The statuses are `default`, `primary`, `info`, `success`, `warning`, and `danger`. The service exposes `Message.primary()` for brand feedback. The independent `loading` flag replaces the built-in status icon with a spinner. The `Message.loading()` shortcut defaults to a persistent duration. The optional overlay works for any message and accepts overlayClass and overlayStyle.
