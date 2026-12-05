<template>
  <mp-tabs default-value="home">
    <mp-tabs-navs aria-label="Navigation with icons">
      <template #prefix><m-icon-star-fill /></template>
      <mp-tab-nav name="home" title="Home">
        <template #icon><m-icon-home-fill /></template>
      </mp-tab-nav>
      <mp-tab-nav name="profile" title="Profile" item-vertical>
        <template #icon><m-icon-user-circle-fill /></template>
      </mp-tab-nav>
      <template #suffix><mp-button size="xs">Admin</mp-button></template>
    </mp-tabs-navs>
    <mp-tabs-items>
      <mp-tab-item name="home">Home content</mp-tab-item>
      <mp-tab-item name="profile">Profile content</mp-tab-item>
    </mp-tabs-items>
  </mp-tabs>
</template>
