<script setup>
import { computed, reactive, ref } from 'vue'
import {
  Button as MpButton,
  Card as MpCard,
  Cascader as MpCascader,
  Cell as MpCell,
  Form as MpForm,
  FormItem as MpFormItem,
  LocaleProvider as MpLocaleProvider,
  Message,
  PageHeader as MpPageHeader,
  Popup as MpPopup,
  Section as MpSection,
  Slider as MpSlider,
  Space as MpSpace,
  Switch as MpSwitch,
} from '@maple-design/ui-vue'
import '@maple-design/ui-vue/style'

const cluster = ref('east-sh')
const popupOpen = ref(false)
const editItem = reactive({ id: '', name: '', limit: 85 })

const clusterOptions = [
  { label: 'East Region', value: 'east', children: [{ label: 'Shanghai Superchargers', value: 'east-sh' }, { label: 'Jiangsu Swap Hubs', value: 'east-js' }] },
  { label: 'South Region', value: 'south', children: [{ label: 'Greater Bay Corridor', value: 'south-gd' }] },
]

const strategies = ref([
  { id: 'R-01', cluster: 'east-sh', name: 'Cable thermal derating (C)', limit: 85, enabled: true },
  { id: 'R-02', cluster: 'east-sh', name: 'Overnight SOC target (%)', limit: 92, enabled: true },
  { id: 'R-03', cluster: 'east-js', name: 'Swap queue alert ratio (%)', limit: 80, enabled: true },
  { id: 'R-04', cluster: 'south-gd', name: 'Peak storage discharge cap (%)', limit: 75, enabled: false },
])

const scopedList = computed(() => strategies.value.filter((s) => s.cluster === cluster.value))

function openTune(item) {
  Object.assign(editItem, { id: item.id, name: item.name, limit: item.limit })
  popupOpen.value = true
}
function saveTune() {
  const target = strategies.value.find((s) => s.id === editItem.id)
  if (target) {target.limit = editItem.limit}
  popupOpen.value = false
  Message.success(`Updated threshold to ${editItem.limit}`)
}
</script>

<template>
  <mp-locale-provider locale="en-US">
    <mp-space direction="column" block size="md">
      <mp-card>
        <mp-page-header title="Regional Cluster Policy Config" :show-back="false">
          Cascader hierarchy selection and bottom-sheet threshold slider tuning
        </mp-page-header>
      </mp-card>

      <mp-card>
        <mp-form layout="horizontal" label-col-flex="5.5rem">
          <mp-form-item label="Target Cluster">
            <mp-cascader v-model="cluster" :options="clusterOptions" placeholder="Select regional cluster" />
          </mp-form-item>
        </mp-form>
      </mp-card>

      <mp-section title="Scoped Policies">
        <mp-space direction="column" block size="sm">
          <mp-card v-for="item in scopedList" :key="item.id" :title="item.name" :subtitle="`${item.id} · Threshold: ${item.limit}`">
            <template #title-action>
              <mp-switch v-model="item.enabled" />
            </template>
            <template #footer>
              <mp-button size="sm" variant="outline" block @click="openTune(item)">Tune Threshold</mp-button>
            </template>
          </mp-card>
        </mp-space>
      </mp-section>

      <mp-popup v-model:open="popupOpen" placement="bottom">
        <mp-card :title="`Tune Threshold · ${editItem.id}`">
          <mp-space direction="column" block size="md">
            <mp-cell title="Policy" border>{{ editItem.name }}</mp-cell>
            <mp-cell :title="`Value: ${editItem.limit}`">
              <mp-slider v-model="editItem.limit" :min="50" :max="100" />
            </mp-cell>
          </mp-space>
          <template #footer>
            <mp-space block>
              <mp-button variant="outline" @click="popupOpen = false">Cancel</mp-button>
              <mp-button status="primary" @click="saveTune">Apply</mp-button>
            </mp-space>
          </template>
        </mp-card>
      </mp-popup>
    </mp-space>
  </mp-locale-provider>
</template>
