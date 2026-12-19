# Theme token contract

Maple and Cedar use the same token model. Only the namespace (`mp` / `c`) and
platform defaults may differ.

## Layers

1. `ref`: raw palette and dimension values. Component styles must not consume
   this layer directly.
2. `sys`: stable product semantics such as `color-content-primary` and
   `control-height-md`. Brand, color-mode and density themes override this
   layer first.
3. Component: stable customization points using
   `--{namespace}-{component}-{part}-{property}-{state?}`.
4. `internal`: measurements and implementation details. These are not public
   API and must not appear in component documentation or theme packages.

## Rules

- A Maple and Cedar component with the same name exposes the same public token
  suffixes with the same meaning.
- Use full semantic words: `background`, `horizontal`, `disabled`; do not use
  `bg`, `x`, or `disable` in new public names.
- State is the final segment: `item-background-selected`.
- Size starts with `size-{xs|sm|md|lg|xl}`.
- Component defaults reference `sys` tokens. A literal is allowed only for a
  component-specific geometry that has no reusable semantic role.
- Platform differences belong in token values, never in token names.
- New or renamed contracts must be added to the cross-repository checker in
  `checks/style-vars-contract.mjs`.

Run `pnpm check:style-vars` before submitting changes.

## Shape and corner radius

Corner roundness and control geometry follow three orthogonal layers:

1. **Theme & Design Tokens (`sys-radius-*` + component `*-radius`)**: Global brand and platform default corners belong in CSS tokens (`--mp-sys-radius-sm | md | lg | pill` and component tokens such as `--mp-button-border-radius`, `--mp-tag-border-radius`, `--mp-search-field-border-radius`). Platform differences (for example `--mp-search-field-border-radius: var(--mp-sys-radius-pill)`) and capsule-default themes (`Themes.firefly`) live strictly in token values, never in JS prop defaults.
2. **Component `shape` prop**: Controls local geometric intent on an instance (`'default' | 'rounded' | 'pill' | 'circle'` on `Button`, `'default' | 'rounded' | 'pill'` on `ButtonGroup`, `Tag`, and `Search`). `'default'` inherits the active theme's component radius token; explicit `'rounded'`, `'pill'`, and `'circle'` support bidirectional overrides (including opting back into `'rounded'` inside `Themes.firefly`).
3. **Component `variant` prop**: Strictly expresses visual surface hierarchy (fill, outline, tonal, text) and never controls outer corner roundness.

## Semantic content colors

Colored content uses the corresponding action or status color by default.
`content-brand` follows `action-primary`; `content-info`, `content-success`,
`content-warning` and `content-danger` follow their `status-*` roles. Button
text, outline and tonal foregrounds follow the matching solid fill. Named Tag
colors use palette step 6. Neutral body text and disabled text keep their own roles.
