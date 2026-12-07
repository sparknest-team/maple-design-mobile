<script setup></script>
<template>
  <p>
    No need for v-model, Favorite is selected initially. Click to toggle.default-value Read only during initialization.
  </p>
  <mp-tab-bar default-value="favorites">
    <mp-tab-bar-item name="home" label="Home" />
    <mp-tab-bar-item name="favorites" label="Favorite" />
    <mp-tab-bar-item name="profile" label="Profile" />
  </mp-tab-bar>
</template>
