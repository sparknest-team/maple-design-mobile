<script setup lang="ts">
import { ref } from 'vue'
import type { MenuContent, MenuOptionLabel } from '@maple-design/ui-vue'

const selectedValue = ref('account')
const status: MenuContent = ({ active }) => (active ? 'Current item selected' : 'Current item unselected')
const options = [
  {
    label: 'Settings',
    value: 'settings',
    extra: status,
    children: [
      { label: 'Account', value: 'account', extra: status },
      { label: 'Notification', value: 'notifications', extra: status },
    ],
  },
  { label: 'Help', value: 'help', extra: status },
]
const helpLabel: MenuOptionLabel = ({ active }) =>
  active ? 'Help (selected)' : 'Help (unselected, visually highlighted)'
</script>

<template>
  <p>
    Current value: {{ selectedValue }}.Account is selected by default. Settings is on the active path, but active=false.
  </p>
  <mp-space wrap>
    <mp-menu v-model="selectedValue" :options="options" :hide-on-select="false" submenu-trigger="click">
      <mp-button>in the render function active</mp-button>
    </mp-menu>
    <mp-menu v-model="selectedValue" :options="options" :hide-on-select="false" submenu-trigger="click">
      <mp-button>in the scoped slot active</mp-button>
      <template #option-extra="{ active }">
        <mp-tag :status="active ? 'primary' : 'default'">{{
          active ? 'Current item selected' : 'Current item unselected'
        }}</mp-tag>
      </template>
    </mp-menu>
    <mp-menu v-model="selectedValue" :hide-on-select="false">
      <mp-button>Custom items and highlight</mp-button>
      <template #content>
        <mp-menu-option value="account">
          <template #default="{ active }">Account: {{ active ? 'Selected' : 'Unselected' }}</template>
        </mp-menu-option>
        <mp-menu-option value="help" :label="helpLabel" highlight />
      </template>
    </mp-menu>
  </mp-space>
</template>
