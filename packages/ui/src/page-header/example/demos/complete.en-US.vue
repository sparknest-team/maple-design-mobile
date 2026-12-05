<script setup>
import { Message } from '@maple-design/ui-vue'

const handleBack = () => Message.info('Go back')
const handleAction = () => Message.success('Followed projects')
const handleCreate = () => Message.info('Create a task')
</script>

<template>
  <mp-card variant="outline" size="sm">
    <mp-page-header show-back @back="handleBack">
      <template #header>
        <mp-breadcrumb>
          <mp-breadcrumb-item>Workspace</mp-breadcrumb-item>
          <mp-breadcrumb-item>Project</mp-breadcrumb-item>
        </mp-breadcrumb>
      </template>
      <template #avatar><mp-avatar shape="square" :size="32">D</mp-avatar></template>
      <template #title>
        <mp-space direction="column" :size="0">
          <span>Design system</span>
          <small>Project overview</small>
        </mp-space>
      </template>
      <template #extra><mp-button @click="handleAction">Follow</mp-button></template>
      <span>Shared design guidelines and component resources for the team.</span>
      <mp-cell title="Owner"><template #extra>Alex</template></mp-cell>
      <mp-cell title="Team"><template #extra>Design platform</template></mp-cell>
      <mp-divider />
      <mp-grid :cols="3" :col-gap="12">
        <mp-grid-item><mp-statistic title="Component" :value="48" tabular-nums /></mp-grid-item>
        <mp-grid-item><mp-statistic title="Active" :value="12" tabular-nums /></mp-grid-item>
        <mp-grid-item><mp-statistic title="Member" :value="8" tabular-nums /></mp-grid-item>
      </mp-grid>
      <template #footer>
        <mp-divider :spacing="[0, 16]" />
        <mp-grid :cols="1" :row-gap="16">
          <mp-grid-item>
            <mp-space justify="space-between" size="xs" wrap>
              <small>Project ID DS-001</small>
              <small>Updated today</small>
            </mp-space>
          </mp-grid-item>
          <mp-grid-item><mp-button block status="primary" @click="handleCreate">Create task</mp-button></mp-grid-item>
        </mp-grid>
      </template>
    </mp-page-header>
  </mp-card>
</template>
