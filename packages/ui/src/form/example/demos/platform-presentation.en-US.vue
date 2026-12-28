<script setup>
import { computed, ref } from 'vue'

const initialModel = () => ({ title: 'Equipment inspection', department: 'design', date: undefined, time: undefined })
const model = ref(initialModel())
const departments = [
  { value: 'dev', label: 'Engineering' },
  { value: 'design', label: 'Design' },
  { value: 'ops', label: 'Operations department' },
]
const committed = computed(() =>
  JSON.stringify({
    title: model.value.title,
    department: model.value.department,
    date: model.value.date ?? null,
    time: model.value.time ?? null,
  }),
)
function reset() {
  model.value = initialModel()
}
</script>
<template>
  <mp-space direction="column" class="platform-presentation-demo">
    <p>Select Engineering, cancel, then select it again and confirm. Observe the submitted model.</p>
    <mp-form :model="model" layout="vertical">
      <mp-form-item label="Task name" field="title"
        ><mp-input v-model="model.title" edit-mode="direct" placeholder="Enter task name"
      /></mp-form-item>
      <mp-form-item label="Responsible department" field="department"
        ><mp-select v-model="model.department" :options="departments" edit-mode="popup" placeholder="Select department"
      /></mp-form-item>
      <mp-form-item label="Execution date" field="date"
        ><mp-date v-model="model.date" edit-mode="popup" placeholder="Select date"
      /></mp-form-item>
      <mp-form-item label="Execution time" field="time"
        ><mp-time v-model="model.time" edit-mode="popup" placeholder="Select time"
      /></mp-form-item>
    </mp-form>
    <div class="platform-presentation-demo__model">
      <strong>Submitted model</strong><output aria-label="Submitted model" role="status">{{ committed }}</output>
    </div>
    <mp-button @click="reset">Reset this example</mp-button>
  </mp-space>
</template>
<style scoped>
.platform-presentation-demo {
  width: 100%;
  min-width: 0;
}
.platform-presentation-demo__model {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  background: var(--mp-sys-color-surface-muted);
  color: var(--mp-sys-color-content-primary);
}
.platform-presentation-demo__model output {
  display: block;
  margin-top: 8px;
  overflow-wrap: anywhere;
  font-size: 12px;
}
</style>
