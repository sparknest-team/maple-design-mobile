<template>
  <mp-space align="flex-end" :size="24" wrap>
    <mp-space direction="column" align="center" :size="8">
      <mp-avatar lazy image-url="/cat.jpg" loading="/cat2.jpg" alt="Lazy loading and placeholders" :size="48" />
      <span class="label">lazy + loading</span>
    </mp-space>
    <mp-space direction="column" align="center" :size="8">
      <mp-avatar
        image-url="data:image/png;base64,AA=="
        error="/cat.jpg"
        alt="Show a placeholder when the image fails to load"
        :size="48"
      />
      <span class="label">error image</span>
    </mp-space>
    <mp-space direction="column" align="center" :size="8">
      <mp-avatar image-url="data:image/png;base64,AA==" alt="Error slot" :size="48">
        <template #error>NA</template>
      </mp-avatar>
      <span class="label">error Slot</span>
    </mp-space>
  </mp-space>
</template>

<style scoped>
.label {
  color: var(--mp-sys-color-content-tertiary);
  font-size: var(--mp-font-size-sm);
}
</style>
