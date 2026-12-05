<template>
  <div class="notice-bar-example">
    <mp-notice-bar text="This is a notification." />
    <mp-notice-bar style="margin-top: 12px" type="info" text="Information" />
    <mp-notice-bar style="margin-top: 12px" mode="closeable" text="Dismissible notification" />
    <mp-notice-bar
      style="margin-top: 12px"
      scrollable
      text="This long announcement scrolls horizontally so you can read the entire message."
    />
  </div>
</template>
