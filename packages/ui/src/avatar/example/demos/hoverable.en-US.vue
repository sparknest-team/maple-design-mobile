<template>
  <mp-space direction="column" :size="24">
    <mp-space align="center" :size="16" wrap>
      <mp-avatar hoverable>H</mp-avatar>
      <mp-avatar hoverable image-url="/cat.jpg" alt="Zoom on hover" />
      <mp-avatar hoverable shape="square">square</mp-avatar>
    </mp-space>
    <mp-avatar-group>
      <mp-avatar hoverable image-url="/cat.jpg" alt="User one" bordered />
      <mp-avatar hoverable image-url="/cat2.jpg" alt="User two" bordered />
      <mp-avatar hoverable image-url="/cat.jpg" alt="User three" bordered />
      <mp-avatar hoverable bordered>+2</mp-avatar>
    </mp-avatar-group>
  </mp-space>
</template>
