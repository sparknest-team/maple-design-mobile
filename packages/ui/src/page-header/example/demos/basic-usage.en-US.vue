<script setup>
import { Message } from '@maple-design/ui-vue'

const handleBack = () => Message.info('Go back')
const handleAction = () => Message.success('Followed projects')
const handleCreate = () => Message.info('Create a task')
</script>

<template>
  <mp-card variant="outline" size="sm">
    <mp-page-header show-back back-button-aria-label="Back to projects" @back="handleBack">
      <template #title>
        <mp-space direction="column" :size="0">
          <h2 style="margin: 0; font: inherit">Design system</h2>
          <small>Project overview</small>
        </mp-space>
      </template>
      <template #extra><mp-button @click="handleAction">Follow</mp-button></template>
      <template #footer><mp-button block status="primary" @click="handleCreate">Create task</mp-button></template>
    </mp-page-header>
  </mp-card>
</template>
