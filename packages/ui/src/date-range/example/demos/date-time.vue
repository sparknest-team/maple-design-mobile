<script setup>
import { ref } from 'vue'

const dateTimeRange = ref([])
</script>

<template>
  <mp-space direction="column" size="lg">
    <p>在顶部选中开始或结束，再点日历右侧的半小时时间即可调整这一端。点「此刻」会把这一端设为当前日期和时间。</p>
    <mp-date-range
      v-model="dateTimeRange"
      range-grouping="endpoint"
      show-time
      :time-fields="['hour', 'minute']"
      format="YYYY-MM-DD HH:mm"
      value-format="YYYY-MM-DD HH:mm"
      placeholder="请选择日期时间范围"
      clearable
    />
  </mp-space>
</template>
