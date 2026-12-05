<template>
  <mp-tabs
    default-value="overview"
    item-class="custom-tab-content"
    :item-style="{ padding: '16px' }"
    item-wrapper-class="custom-tab-panel"
    :item-wrapper-style="{ border: '1px solid currentColor', borderRadius: '8px' }"
    tab-class="custom-tab-label"
    :tab-style="{ borderRadius: '8px' }"
  >
    <mp-tabs-navs :style="{ paddingInline: 0 }">
      <mp-tab-nav name="overview" title="Overview" />
      <mp-tab-nav name="details" title="Details" />
    </mp-tabs-navs>
    <mp-tabs-items>
      <mp-tab-item name="overview">Set styles for the navigation, content and wrapper.</mp-tab-item>
      <mp-tab-item name="details"
        >Keep the built-in selected state with a custom class. Styles update reactively.</mp-tab-item
      >
    </mp-tabs-items>
  </mp-tabs>
</template>
