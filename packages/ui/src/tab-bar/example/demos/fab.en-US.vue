<script setup>
import { ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const fab = ref(0)
const isEven = ref(true)
const composerOpen = ref(false)
const draft = ref('')
const variant = ref(0)
function handlePublish() {
  Message.success('Publish demo complete')
  draft.value = ''
}
</script>

<template>
  <p>
    Use the floating action button to publish, take a photo or create an item. Click the plus sign to open the composer
    and keep the current tab.
  </p>
  <mp-space wrap role="group" aria-label="Floating button position">
    <mp-button :variant="isEven ? 'default' : 'outline'" :aria-pressed="isEven" @click="isEven = true"
      >4 navigation items: centered button</mp-button
    >
    <mp-button :variant="isEven ? 'outline' : 'default'" :aria-pressed="!isEven" @click="isEven = false"
      >5 navigation items: right-aligned button</mp-button
    >
  </mp-space>
  <mp-tab-bar
    v-model="fab"
    style="margin-top: 40px"
    :fab-props="{ 'aria-label': 'Post update' }"
    @fab-click="composerOpen = true"
  >
    <template #fab
      ><mp-icon :size="24"><m-icon-plus /></mp-icon
    ></template>
    <mp-tab-bar-item label="Home">
      <template #icon
        ><mp-icon :size="22"><m-icon-home-fill /></mp-icon
      ></template>
    </mp-tab-bar-item>
    <mp-tab-bar-item label="Discover">
      <template #icon
        ><mp-icon :size="22"><m-icon-search /></mp-icon
      ></template>
    </mp-tab-bar-item>
    <mp-tab-bar-item label="Favorite">
      <template #icon
        ><mp-icon :size="22"><m-icon-heart-fill /></mp-icon
      ></template>
    </mp-tab-bar-item>
    <mp-tab-bar-item label="Message">
      <template #icon
        ><mp-icon :size="22"><m-icon-bell-fill /></mp-icon
      ></template>
    </mp-tab-bar-item>
    <mp-tab-bar-item v-if="!isEven" label="Profile">
      <template #icon
        ><mp-icon :size="22"><m-icon-user-circle-fill /></mp-icon
      ></template>
    </mp-tab-bar-item>
  </mp-tab-bar>
  <mp-dialog v-model:open="composerOpen" title="Post update" confirm-button-text="Post update" @confirm="handlePublish">
    <p>Try the publishing interaction locally. No content is sent to a server.</p>
    <mp-textarea v-model="draft" placeholder="Share your thoughts" aria-label="Share your thoughts" />
  </mp-dialog>
</template>
