<script setup lang="ts"></script>

<template>
  <mp-space wrap>
    <mp-menu trigger="click">
      <mp-button>Click trigger</mp-button>

      <template #content>
        <mp-menu-option label="Option 1" />
        <mp-menu-option label="Option 2" />
      </template>
    </mp-menu>

    <mp-menu trigger="hover">
      <mp-button>Hover trigger</mp-button>

      <template #content>
        <mp-menu-option label="Option 1" />
        <mp-menu-option label="Option 2" />
      </template>
    </mp-menu>
  </mp-space>
</template>

<style>
.menu-example-area {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 160px;
  background-color: var(--mp-sys-color-fill-subtle);
}

.menu-example-footer {
  padding: 8px 12px;
}
</style>
