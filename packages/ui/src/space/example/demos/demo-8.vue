<script setup></script>

<template>
  <mp-space v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" wrap>
    <span>{{ size }}</span><span>项目 1</span><span>项目 2</span>
  </mp-space>
</template>
