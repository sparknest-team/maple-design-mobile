<script setup lang="ts">
import { proxyRefs as demoProxyRefs, reactive, ref } from 'vue'

const scene1 = demoProxyRefs(
  (() => {
    const widthOpen = ref(false)

    const simpleOpen = ref(false)

    const draggableOpen = ref(false)

    const fullscreenOpen = ref(false)
    return { widthOpen, simpleOpen, draggableOpen, fullscreenOpen }
  })(),
)

const scene2 = demoProxyRefs(
  (() => {
    const longContentOpen = ref(false)
    return { longContentOpen }
  })(),
)
</script>

<template>
  <div class="demo-comparison">
    <section class="demo-comparison-case demo-comparison-case--1" data-comparison-scene="layout">
      <h4>Layout</h4>
      <mp-button status="warning" block @click="scene1.widthOpen = true">Custom width</mp-button>
      <mp-dialog
        v-model:open="scene1.widthOpen"
        :width="320"
        title="Orchid Pavilion Preface"
        message="Calligraphy practice Flowing brushwork"
      />
      <mp-button status="warning" block @click="scene1.simpleOpen = true">Simple dialog</mp-button>
      <mp-dialog
        v-model:open="scene1.simpleOpen"
        simple
        title="Orchid Pavilion Preface"
        message="Calligraphy practice Flowing brushwork"
      />
      <mp-button status="warning" block @click="scene1.draggableOpen = true">Draggable dialog</mp-button>
      <mp-dialog
        v-model:open="scene1.draggableOpen"
        draggable
        title="Orchid Pavilion Preface"
        message="Calligraphy practice Flowing brushwork"
      />
      <mp-button status="warning" block @click="scene1.fullscreenOpen = true">Full-screen dialog</mp-button>
      <mp-dialog
        v-model:open="scene1.fullscreenOpen"
        fullscreen
        title="Orchid Pavilion Preface"
        message="Calligraphy practice Flowing brushwork"
      />
    </section>

    <section class="demo-comparison-case demo-comparison-case--2" data-comparison-scene="long-content">
      <h4>Long Content</h4>
      <mp-button status="warning" block @click="scene2.longContentOpen = true">Long content</mp-button>
      <mp-dialog
        v-model:open="scene2.longContentOpen"
        title="Long content"
        :body-style="{
          maxHeight: '50vh',
          overflowY: 'auto',
        }"
      >
        <p v-for="item in 12" :key="item">{{ item }}. Long content scrolls while the title and actions stay visible.</p>
      </mp-dialog>
    </section>
  </div>
</template>

<style scoped lang="less">
.demo-comparison {
  display: grid;
  gap: 24px;
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case {
  min-width: 0;
  max-width: 100%;
}
.demo-comparison-case > h4 {
  margin: 0 0 12px;
  font-size: 14px;
}

.demo-comparison-case--1 {
  .mp-button {
    margin-bottom: 11px;
  }

  .dialog-demo__footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 0 12px 12px;
  }

  :deep(.dialog-demo__body--custom) {
    font-weight: 500;
  }

  .dialog-demo__body-content {
    padding: 16px 20px;
  }
}
.demo-comparison-case--2 {
  .mp-button {
    margin-bottom: 11px;
  }

  .dialog-demo__footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 0 12px 12px;
  }

  :deep(.dialog-demo__body--custom) {
    font-weight: 500;
  }

  .dialog-demo__body-content {
    padding: 16px 20px;
  }
}
</style>
