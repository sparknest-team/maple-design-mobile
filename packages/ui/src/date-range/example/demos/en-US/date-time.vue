<script setup>
import { ref } from 'vue'

const dateTimeRange = ref([])
</script>

<template>
  <mp-space direction="column" size="lg">
    <p>
      Select Start or End above, then choose a half-hour time beside the calendar. Now sets that endpoint to the current
      date and time.
    </p>
    <mp-date-range
      v-model="dateTimeRange"
      range-grouping="endpoint"
      show-time
      :time-fields="['hour', 'minute']"
      format="YYYY-MM-DD HH:mm"
      value-format="YYYY-MM-DD HH:mm"
      placeholder="Select date and time range"
      clearable
    />
  </mp-space>
</template>
