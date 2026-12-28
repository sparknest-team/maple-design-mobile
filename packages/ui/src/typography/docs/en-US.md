# Typography

Cedar (PC) ships a full typography utility set (alignment, type scale recipes, size, family, weight, line-height; prefix `c-`).  
Maple (Mobile) **does not** duplicate that pack: mobile type is covered by components and `--mp-font-size-*` tokens; use [Atomic CSS](/en-US/guide/style/atomic-css/) Uno / TW presets when you need atomic classes.

Shared semantic text-color utilities remain in Utilities: `mp-content-primary` … `mp-content-decorative` (`--mp-color-text-*`).

### Related

- [Utilities Overview](/en-US/guide/style/utilities/)
- [Atomic CSS](/en-US/guide/style/atomic-css/)
- [Utility Spec](/en-US/practices/utility-spec/)

## Basic examples

### Basic usage

```demo
../example/basic.en-US.vue
```
