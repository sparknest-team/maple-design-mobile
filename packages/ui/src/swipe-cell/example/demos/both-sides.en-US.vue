<template>
  <mp-swipe-cell>
    <template #left>
      <mp-button status="primary" style="height: 100%; border-radius: 0">Select</mp-button>
    </template>
    <mp-cell title="Swipe on either side" border />
    <template #right>
      <mp-button status="danger" style="height: 100%; border-radius: 0">Remove</mp-button>
    </template>
  </mp-swipe-cell>
</template>
