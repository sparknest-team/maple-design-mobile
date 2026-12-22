# Container & Form Alignment

Maple (mobile) and Cedar (desktop) share a unified cross-platform **container inset scale, three-tier spacing ownership model, and explicit `flush` container contract**. Whether rendering full-bleed forms, standalone surface cards, or `Cell`, borderless `List`, and deferred-edit fields nested inside `Card`, `Section`, `Collapse`, `Tabs`, or `Dialog`, headings, labels, body copy, and inset dividers stay locked to a single vertical keyline with **zero cross-component DOM coupling**.

---

## Core Principle: Three-Tier Spacing Ownership

Never stack horizontal padding across flow wrappers and surface containers at the same time:

| Tier | Representative Components | Default Horizontal Inset (`md`) | Responsibility |
| --- | --- | --- | --- |
| **1. Surface Container** | `Card`, `Section(outline \| tonal)`, `List`, `Cell`, `Collapse` | **`16px`** (`--{p}-sys-space-6`) | Owns background, border, or full-row hit targets across the five-step scale: `xs: 8px`, `sm: 12px`, `md: 16px`, `lg: 20px`, `xl: 24px` |
| **2. Pure Flow Wrapper** | `Form`, `Section(plain \| heading-line)`, `PageHeader` | **`0px`** | Has no card border or fill; uses `padding-inline: 0` symmetrically so children align directly to the parent content box |
| **3. Field Control** | `Input(standard)`, `readPretty`, `edit-mode="popup \| click \| dblclick"` | **`0px`** text keyline | Borderless inputs, read-only text, and deferred-edit triggers start at `0px`; hover capsules expand outward internally |

---

## Scenario 1: Unified `16px` Keyline Across Standalone Containers

When `Card`, `Section(variant="outline" | "tonal")`, `List`, `Cell`, and `Collapse` stack vertically on a page, their default `md` text origin, inset dividers, and trailing actions all align at **`16px`** (`--mp-sys-space-6` / `--c-sys-space-6`), eliminating the jagged edges previously caused by mixing `12px`, `13px`, `16px`, and `20px`.

<img src="./assets/alignment/03-maple-standalone-containers.png" alt="Before and after comparison unifying standalone Maple containers to a 16px horizontal keyline" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## Scenario 2: Symmetric `0px` Edges on `Section(plain)`

`Section(variant="plain" | "heading-line")` is a pure flow grouping wrapper rather than a card surface. Both its header and `.mp-section__surface` / `.c-section__surface` keep `0px` horizontal padding on both sides so trailing header actions (`extra`) align flush with form controls below.

<img src="./assets/alignment/04-maple-section-plain-asymmetry.png" alt="Before and after comparison fixing Section plain trailing padding asymmetry" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## Scenario 3: Form Cell Mode & Deferred-Edit Text Keylines

### Mobile (Maple): `Form` (`layout="horizontal"` + `item-divider`) Alongside `Cell`

- **Flow wrapper contract**: `Form` adds no horizontal outer padding of its own. Wrap full-page forms in a `16px` page container—or place `Form` directly inside a `Card` / `Section(outline)`—to share the exact `16px` keyline with `Cell`.
- **Zero-inset popup triggers (`edit-mode="popup"`)**: `.mp-field-presentation__reference` uses `0` horizontal padding so its value text starts at the exact same `0px` keyline as `Input(variant="standard")` and `read-pretty` fields.

<img src="./assets/alignment/02-maple-form-cell-mode-mismatch.png" alt="Before and after comparison aligning Maple Form Cell mode and popup edit triggers" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### Desktop (Cedar): Internal Hover Capsule Expansion for `edit-mode="click" | "dblclick"`

Desktop in-place click editing needs a hover pill background and trailing edit icon while matching `read-pretty` rows to the pixel. `.c-field-presentation__reference` applies **`margin-inline: -8px; padding: 0 8px`** inside its own anchor wrapper, expanding the hover pill outward while keeping the text keyline at `0px` with zero layout shift when toggling edit state.

<img src="./assets/alignment/05-cedar-click-edit-vs-readpretty.png" alt="Before and after comparison aligning Cedar click-edit hover capsule with readPretty fields" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

---

## Scenario 4: Explicit `flush` Containers for `Cell` and Borderless `List`

When interactive `Cell` rows, a borderless `List(:bordered="false")`, or a full-width `Table` are placed inside a padded outer container:

1. **Without `flush`**: Parent `16px` + child `16px` compound into a `32px` double indent and leave dead white margins around pressed rows;
2. **Setting `padding-inline: 0` on the child row (anti-pattern)**: Touch ripples, hover backgrounds, and dividers get clipped at the parent's `16px` padding boundary;
3. **Cross-component negative-margin CSS selectors (anti-pattern)**: Breaks whenever intermediate DOM wrappers (`v-for` groups, permission wrappers, custom divs) sit between container and row, coupling components to private DOM internals.

### Unified Solution: Enable `flush` on the Outer Container

Every padded container in the design system exposes a unified **`flush`** prop that **removes padding from the container body while preserving `16px` insets on headers and footers**. Child `Cell` and `List` components keep their native `16px` padding intact—delivering 100% edge-to-edge ripples/hover states and an exact `16px` text keyline across any wrapper depth:

<img src="./assets/alignment/01-maple-cell-in-card-solution.png" alt="Comparison of double indent, padding: 0 clipped ripple, and explicit Card flush for Cell inside Card" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

<img src="./assets/alignment/06-cedar-containers-and-nested-list.png" alt="Comparison of Cedar standalone container alignment and Card flush with borderless List" style="width: 100%; display: block; border-radius: 8px; border: 1px solid var(--mp-sys-color-border-default, #e5e6eb); margin: 16px 0;" />

### Container `flush` Support Matrix

| Container | `flush` Behavior | Group Inheritance & Per-Item Override |
| --- | --- | --- |
| `Card` | Clears body padding and leading/trailing gaps when header/footer is absent; preserves header & footer insets | — |
| `Section` | Clears body padding while preserving header insets (`plain` / `heading-line` are already `0` and remain `0`) | — |
| `Collapse` / `CollapseItem` | Clears expanded panel content padding while preserving collapse header insets | `CollapseItem` inherits `Collapse` `flush` by default and accepts `:flush="true \| false"` per item |
| `Tabs` / `TabPane` / `TabItem` | Clears default panel content block padding (and inline-start offset in vertical tabs) | `TabPane` / `TabItem` inherits `Tabs` `flush` by default and accepts `:flush="true \| false"` per panel |
| `Dialog` | Clears body padding in standard (non-`simple`) mode while preserving header and footer insets | Supported on component and `Dialog.open({ simple: false, flush: true })` |
| Cedar `Drawer` | Clears drawer body padding while preserving header and footer insets | Supported on component and `Drawer.open({ flush: true })` |

*(Note: `Popup`, `FloatingPanel`, `Paper`, `Form`, and `Layout` already have `0` body padding by default and require no `flush` prop.)*

### Practical Examples

```html
<!-- 1. Card / Section hosting interactive Cell rows -->
<mp-card title="Account & Security" flush>
  <mp-cell title="Phone Number" border clickable ripple>
    <template #extra>138****8888</template>
  </mp-cell>
  <mp-cell title="Trusted Devices" clickable ripple />
</mp-card>

<!-- 2. Collapse accordion: group-level flush with per-item :flush="false" override -->
<mp-collapse v-model="activeNames" flush>
  <mp-collapse-item name="devices" title="Bound Terminals (Full-Bleed Rows)">
    <mp-cell title="iPhone 16 Pro" border clickable ripple />
    <mp-cell title="Field Inspection Pad" clickable ripple />
  </mp-collapse-item>
  <mp-collapse-item name="notice" title="Security Policy (Padded Copy)" :flush="false">
    High-value asset transfers are restricted for 24 hours after changing primary devices.
  </mp-collapse-item>
</mp-collapse>

<!-- 3. Tabs: full-bleed list tab alongside a padded filter form tab -->
<mp-tabs v-model="activeTab">
  <mp-tab-pane name="list" title="Inspection Queue" flush>
    <mp-cell title="Hongqiao Winter Survey" border clickable ripple />
    <mp-cell title="Jiading Depot Audit" border clickable ripple />
  </mp-tab-pane>
  <mp-tab-pane name="filter" title="Filters">
    <mp-form layout="vertical">
      <mp-form-item label="Keyword"><mp-input /></mp-form-item>
    </mp-form>
  </mp-tab-pane>
</mp-tabs>
```

---

## Mandatory Checklist for Future Component Changes

Every future addition or modification to containers, lists, and form components must satisfy these rules:

1. **Five-step inset scale**: Any bordered or filled surface container must follow `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` horizontal insets.
2. **Zero-coupling `flush` contract**: Any container with default body padding must expose `flush?: boolean` to zero out body padding (compound containers such as `Collapse` and `Tabs` must support group inheritance plus per-item boolean overrides); **never write cross-component negative-margin selectors to cancel parent padding**.
3. **Zero horizontal padding on flow wrappers**: Unbordered layout wrappers must never add asymmetric or implicit inline padding.
4. **Outward hit-target expansion**: Hover capsules on read/deferred-edit controls must expand outward inside their own anchor wrapper using negative `margin-inline` paired with equal `padding-inline` so text stays anchored at `0px`.
