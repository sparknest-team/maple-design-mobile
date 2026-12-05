<script setup>
import { reactive, ref } from 'vue'

const model = reactive({ name: '', city: 'shanghai', notice: true, service: 'test-drive', note: '' })
const result = ref('')
const cities = [
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Beijing', value: 'beijing' },
]
</script>

<template>
  <section class="theme-form-preview" aria-label="Themed form preview">
    <h2>Book test drive</h2>
    <p>Switch themes to compare the buttons, inputs, selectors and text.</p>
    <mp-form :model="model" layout="vertical" @submit-success="result = 'Appointment details validated (local demo)'">
      <mp-form-item field="name" label="Contact" required>
        <mp-input v-model="model.name" aria-label="Contact" placeholder="Enter a name" clearable />
      </mp-form-item>
      <mp-form-item field="city" label="City">
        <mp-select v-model="model.city" :options="cities" aria-label="City" />
      </mp-form-item>
      <mp-form-item field="service" label="Project">
        <mp-radio-group v-model="model.service">
          <mp-radio value="test-drive">Test drive</mp-radio>
          <mp-radio value="visit">In-store experience</mp-radio>
        </mp-radio-group>
      </mp-form-item>
      <mp-form-item field="note" label="Notes">
        <mp-textarea v-model="model.note" aria-label="Notes" placeholder="Other requirements" />
      </mp-form-item>
      <mp-form-item field="notice" label="Appointment reminder">
        <mp-switch v-model="model.notice" aria-label="Appointment reminder" />
      </mp-form-item>
      <mp-button status="primary" block html-type="submit">Book appointment</mp-button>
      <p v-if="result" role="status">{{ result }}</p>
    </mp-form>
  </section>
</template>

<style scoped>
.theme-form-preview {
  min-width: 0;
  color: var(--mp-sys-color-content-primary);
  background: var(--mp-sys-color-surface-page);
}
</style>
