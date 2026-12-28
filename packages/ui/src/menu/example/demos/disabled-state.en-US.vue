<script setup lang="ts"></script>

<template>
  <mp-space wrap>
    <mp-menu disabled>
      <mp-button disabled>Disabled menu</mp-button>

      <template #content>
        <mp-menu-option label="Option 1" />
      </template>
    </mp-menu>

    <mp-menu>
      <mp-button>Disabled option</mp-button>

      <template #content>
        <mp-menu-option label="Available options" />
        <mp-menu-option label="Disabled item" disabled />
        <mp-menu-option label="Another available option" />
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
