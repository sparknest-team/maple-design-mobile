<script setup lang="ts">
const categories = [
  { key: 'all', title: 'All' },
  { key: 'music', title: 'Music' },
  { key: 'video', title: 'Video' },
  { key: 'books', title: 'Books', disabled: true },
  { key: 'games', title: 'Game' },
  { key: 'sports', title: 'Sports' },
]
</script>

<template>
  <mp-tabs default-value="all" swipeable scroll-position="center">
    <mp-tabs-navs aria-label="Content category">
      <mp-tab-nav
        v-for="category in categories"
        :key="category.key"
        :name="category.key"
        :title="category.title"
        :disabled="category.disabled"
      />
    </mp-tabs-navs>
    <mp-tabs-items>
      <mp-tab-item v-for="category in categories" :key="category.key" :name="category.key"
        >{{ category.title }} Content</mp-tab-item
      >
    </mp-tabs-items>
  </mp-tabs>
</template>
