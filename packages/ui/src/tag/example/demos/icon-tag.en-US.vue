<script setup></script>

<template>
  <mp-space wrap :size="['2.666vmin', '2.666vmin']">
    <mp-tag status="success">
      <template #icon><m-icon-check /></template>
      Done
    </mp-tag>
    <mp-tag status="info">
      <template #icon><m-icon-info-circle-fill /></template>
      Information
    </mp-tag>
  </mp-space>
</template>
