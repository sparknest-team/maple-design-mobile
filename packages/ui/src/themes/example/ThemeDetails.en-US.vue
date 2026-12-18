<script setup lang="ts">
import type { UploadFileItem } from '@maple-design/ui-vue'
import { computed, ref } from 'vue'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const variants = ['outline', 'filled', 'standard'] as const
const disabled = ref(false)
const readonly = ref(false)
const error = ref(false)
const size = ref<(typeof sizes)[number]>('md')
const variant = ref<(typeof variants)[number]>('outline')
const options = [
  { value: 'beijing', label: 'Beijing' },
  { value: 'shanghai', label: 'Shanghai' },
]
const cascaderOptions = [{ value: 'china', label: 'China', children: options }]

const inputValue = ref('Beijing')
const textareaValue = ref('Textarea value')
const selectValue = ref('beijing')
const cascaderValue = ref('beijing')
const selectMultiple = ref(['beijing', 'shanghai'])
const cascaderMultiple = ref(['beijing', 'shanghai'])
const selectOverflow = ref(['long', 'beijing', 'shanghai'])
const cascaderOverflow = ref(['long', 'beijing', 'shanghai'])
const selectedOptions = [
  ...options,
  {
    value: 'long',
    label:
      'A very long selected option label for overflow comparison — full text preview keeps the selected value unchanged.',
  },
]
const selectedCascaderOptions = [{ value: 'china', label: 'China', children: selectedOptions }]
function resetSelections() {
  inputValue.value = 'Beijing'
  selectValue.value = 'beijing'
  cascaderValue.value = 'beijing'
  selectMultiple.value = ['beijing', 'shanghai']
  cascaderMultiple.value = ['beijing', 'shanghai']
  selectOverflow.value = ['long', 'beijing', 'shanghai']
  cascaderOverflow.value = ['long', 'beijing', 'shanghai']
}

const formVariant = ref<'outline' | 'filled' | 'standard'>('outline')
const editMode = ref<'direct' | 'popup'>('direct')
const state = ref('normal')
const flags = computed(() => ({
  disabled: state.value === 'disabled',
  readonly: state.value === 'readonly',
  status: state.value === 'error' ? ('danger' as const) : undefined,
}))
const formCities = [
  { value: 'shanghai', label: 'Shanghai' },
  { value: 'beijing', label: 'Beijing' },
  { value: 'disabled', label: 'Unavailable city', disabled: true },
]
const regions = [{ value: 'china', label: 'China', children: formCities }]
const formSingle = ref('shanghai')
const formMultiple = ref(['shanghai', 'beijing'])
const region = ref('shanghai')
const regionMultiple = ref(['shanghai', 'beijing'])
const formDate = ref('2026-10-26')
const datetime = ref('2026-10-26 14:30:00')
const formTime = ref('14:30:00')
const dates = ref(['2026-10-26', '2026-11-03'])
const times = ref(['09:00:00', '18:00:00'])
const checks = ref(['selected'])
const radio = ref('selected')
const buttonRadio = ref('selected')
const switches = ref({ circle: true, round: true, line: true, tonal: true })
const switchVariants = ['circle', 'round', 'line', 'tonal'] as const
const listTypes = ['text', 'picture', 'picture-card'] as const
const image =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120"><rect width="160" height="120" fill="#5865a8"/><circle cx="80" cy="60" r="32" fill="#dce4ff"/></svg>',
  )
const files = (): UploadFileItem[] => [
  {
    uid: 'image',
    name: 'Completed image.svg',
    type: 'image/svg+xml',
    url: image,
    size: 4096,
    status: 'success',
    percent: 100,
  },
  {
    uid: 'video',
    name: 'Preview video.mp4',
    type: 'video/mp4',
    duration: 125,
    size: 8192,
    status: 'success',
    percent: 100,
  },
  { uid: 'pending', name: 'Uploading.txt', size: 1024, status: 'uploading', percent: 42 },
  { uid: 'error', name: 'Upload failed.txt', size: 2048, status: 'error', percent: 0 },
]
const uploads = ref({ text: files(), picture: files(), 'picture-card': files() })
function resetUploads() {
  uploads.value = { text: files(), picture: files(), 'picture-card': files() }
}
</script>

<template>
  <section class="theme-details" aria-label="More theme comparisons">
    <mp-collapse>
      <mp-collapse-item title="Field variants, sizes and states" name="fields">
        <p>
          Compare outlined, filled and underlined fields at different sizes. Toggle disabled, read-only and error
          states.
        </p>
        <section aria-label="Form control size comparison" class="control-size-comparison">
          <mp-space wrap :size="12">
            <mp-radio-group v-model="size" edit-mode="direct" aria-label="Comparison size">
              <mp-radio v-for="item in sizes" :key="item" edit-mode="direct" :value="item">{{ item }}</mp-radio>
            </mp-radio-group>
            <mp-radio-group v-model="variant" edit-mode="direct" aria-label="Comparison variant">
              <mp-radio v-for="item in variants" :key="item" edit-mode="direct" :value="item">{{ item }}</mp-radio>
            </mp-radio-group>
          </mp-space>
          <mp-space wrap>
            <mp-checkbox v-model="disabled" edit-mode="direct">Disabled / Disabled comparison</mp-checkbox>
            <mp-checkbox v-model="readonly" edit-mode="direct">Readonly / Read-only comparison</mp-checkbox>
            <mp-checkbox v-model="error" edit-mode="direct">Error / Error comparison</mp-checkbox>
          </mp-space>
          <div class="control-size-comparison__grid">
            <div data-control="Input">
              <p>Input</p>
              <mp-input
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                placeholder="Input"
              />
            </div>
            <div data-control="Textarea">
              <p>Textarea</p>
              <mp-textarea
                v-model="textareaValue"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                placeholder="Textarea"
                :rows="2"
              />
            </div>
            <div data-control="Button">
              <p>Button</p>
              <mp-button :size="size" variant="outline">Button</mp-button>
            </div>
            <div data-control="Select">
              <p>Select</p>
              <mp-select
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                :options="options"
                placeholder="Select"
              />
            </div>
            <div data-control="Date">
              <p>Date</p>
              <mp-date
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                placeholder="Date"
              />
            </div>
            <div data-control="Time">
              <p>Time</p>
              <mp-time
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                placeholder="Time"
              />
            </div>
            <div data-control="InputNumber">
              <p>InputNumber</p>
              <mp-input-number
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                placeholder="Number"
              />
            </div>
            <div data-control="AutoComplete">
              <p>AutoComplete</p>
              <mp-auto-complete
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                :options="options"
                placeholder="AutoComplete"
              />
            </div>
            <div data-control="Cascader">
              <p>Cascader</p>
              <mp-cascader
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                :options="cascaderOptions"
                placeholder="Cascader"
              />
            </div>
            <div data-control="DateRange">
              <p>DateRange</p>
              <mp-date-range
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                :placeholder="['Start', 'End']"
              />
            </div>
            <div data-control="TimeRange">
              <p>TimeRange</p>
              <mp-time-range
                :disabled="disabled"
                :readonly="readonly"
                :status="error ? 'danger' : undefined"
                edit-mode="direct"
                :size="size"
                :variant="variant"
                :placeholder="['Start', 'End']"
              />
            </div>
          </div>

          <section aria-label="Selected control size comparison" class="control-size-comparison__states">
            <mp-space wrap align="center" :size="12">
              <span
                >Selected / Clearable / Multiple — Populated and clearable fields with single-line multiple
                selection</span
              >
              <span
                >Hover or focus truncated text; tap on touch screens / Hover or focus to see the full text. On a touch
                screen, tap to open and tap outside to close.</span
              >
              <mp-button size="sm" variant="outline" @click="resetSelections">Reset / Restore selection</mp-button>
            </mp-space>
            <div class="control-size-comparison__grid">
              <div data-control="InputValue">
                <p>Input · clearable</p>
                <mp-input
                  v-model="inputValue"
                  :disabled="disabled"
                  :readonly="readonly"
                  :status="error ? 'danger' : undefined"
                  edit-mode="direct"
                  :size="size"
                  :variant="variant"
                  clearable
                  placeholder="Input value"
                />
              </div>
              <div data-control="ButtonReference">
                <p>Button · reference</p>
                <mp-button :size="size" variant="outline">Button</mp-button>
              </div>
              <div data-control="SelectValue">
                <p>Select · clearable</p>
                <mp-select
                  v-model="selectValue"
                  :disabled="disabled"
                  :readonly="readonly"
                  :status="error ? 'danger' : undefined"
                  edit-mode="direct"
                  :size="size"
                  :variant="variant"
                  :options="selectedOptions"
                  clearable
                  placeholder="Select value"
                />
              </div>
              <div data-control="CascaderValue">
                <p>Cascader · clearable</p>
                <mp-cascader
                  v-model="cascaderValue"
                  :disabled="disabled"
                  :readonly="readonly"
                  :status="error ? 'danger' : undefined"
                  edit-mode="direct"
                  :size="size"
                  :variant="variant"
                  :options="selectedCascaderOptions"
                  clearable
                  placeholder="Cascader value"
                />
              </div>
              <div data-control="SelectMultiple">
                <p>Select · multiple / nowrap</p>
                <mp-select
                  v-model="selectMultiple"
                  :disabled="disabled"
                  :readonly="readonly"
                  :status="error ? 'danger' : undefined"
                  edit-mode="direct"
                  :size="size"
                  :variant="variant"
                  :options="selectedOptions"
                  multiple
                  tag-nowrap
                  clearable
                  placeholder="Select multiple"
                />
              </div>
              <div data-control="CascaderMultiple">
                <p>Cascader · multiple / nowrap</p>
                <mp-cascader
                  v-model="cascaderMultiple"
                  :disabled="disabled"
                  :readonly="readonly"
                  :status="error ? 'danger' : undefined"
                  edit-mode="direct"
                  :size="size"
                  :variant="variant"
                  :options="selectedCascaderOptions"
                  multiple
                  tag-nowrap
                  clearable
                  placeholder="Cascader multiple"
                />
              </div>
              <div data-control="SelectOverflow">
                <p>Select · long values / nowrap</p>
                <mp-select
                  v-model="selectOverflow"
                  :disabled="disabled"
                  :readonly="readonly"
                  :status="error ? 'danger' : undefined"
                  edit-mode="direct"
                  :size="size"
                  :variant="variant"
                  :options="selectedOptions"
                  multiple
                  tag-nowrap
                  clearable
                  placeholder="Select long values"
                />
              </div>
              <div data-control="CascaderOverflow">
                <p>Cascader · long values / nowrap</p>
                <mp-cascader
                  v-model="cascaderOverflow"
                  :disabled="disabled"
                  :readonly="readonly"
                  :status="error ? 'danger' : undefined"
                  edit-mode="direct"
                  :size="size"
                  :variant="variant"
                  :options="selectedCascaderOptions"
                  multiple
                  tag-nowrap
                  clearable
                  placeholder="Cascader long values"
                />
              </div>
            </div>
          </section>
        </section>
      </mp-collapse-item>
      <mp-collapse-item title="Selection, switches and uploads" name="selection">
        <p>Check selection, loading and attachments. Uploads are simulated locally.</p>
        <section class="form-state-demo" aria-label="Selection and upload states">
          <p>Switch among eight themes above and try the controls. File uploads stay local.</p>
          <mp-space direction="column" block>
            <mp-radio-group v-model="formVariant" edit-mode="direct" aria-label="Field variant comparison">
              <mp-radio v-for="v in ['outline', 'filled', 'standard']" :key="v" :value="v">{{ v }}</mp-radio>
            </mp-radio-group>
            <mp-radio-group v-model="editMode" edit-mode="direct" aria-label="Editing mode comparison">
              <mp-radio value="inline">inline Popup layer</mp-radio><mp-radio value="popup">popup Popup</mp-radio>
            </mp-radio-group>
            <mp-radio-group v-model="state" edit-mode="direct" aria-label="Interaction state comparison">
              <mp-radio value="normal">Normal</mp-radio><mp-radio value="disabled">Disabled</mp-radio>
              <mp-radio value="readonly">Read only</mp-radio><mp-radio value="error">Error</mp-radio>
            </mp-radio-group>
          </mp-space>
          <h3>Select / Cascader: Single and multiple selection, search and disabled options</h3>
          <mp-space direction="column" block>
            <mp-select
              v-model="formSingle"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              :options="formCities"
              filterable
              clearable
              placeholder="Select one city"
              aria-label="City single selection"
            />
            <mp-select
              v-model="formMultiple"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              :options="formCities"
              multiple
              filterable
              clearable
              placeholder="Select multiple cities"
              aria-label="City multiple selection"
            />
            <mp-cascader
              v-model="region"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              :options="regions"
              filterable
              clearable
              placeholder="Select one region"
              aria-label="Region single selection"
            />
            <mp-cascader
              v-model="regionMultiple"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              :options="regions"
              multiple
              filterable
              clearable
              placeholder="Select multiple regions"
              aria-label="Region multiple selection"
            />
          </mp-space>
          <h3>Dates, date and time, time and ranges</h3>
          <mp-space direction="column" block>
            <mp-date
              v-model="formDate"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              clearable
              placeholder="Date"
              aria-label="Date state"
            />
            <mp-date
              v-model="datetime"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              show-time
              clearable
              placeholder="Date and time"
              aria-label="Date and time state"
            />
            <mp-time
              v-model="formTime"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              clearable
              placeholder="Time"
              aria-label="Time state"
            />
            <mp-date-range
              v-model="dates"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              clearable
              aria-label="Date range state"
            />
            <mp-time-range
              v-model="times"
              v-bind="flags"
              :variant="formVariant"
              :edit-mode="editMode"
              clearable
              aria-label="Time range state"
            />
          </mp-space>
          <h3>Checkbox: Unselected, selected and indeterminate</h3>
          <mp-checkbox-group v-model="checks" v-bind="flags" edit-mode="direct" aria-label="Checkbox group state">
            <mp-checkbox value="empty">Unselected</mp-checkbox><mp-checkbox value="selected">Selected</mp-checkbox>
          </mp-checkbox-group>
          <mp-checkbox v-bind="flags" indeterminate edit-mode="direct">Partially selected</mp-checkbox>
          <h3>Radio: Standard and button styles</h3>
          <mp-radio-group v-model="radio" v-bind="flags" edit-mode="direct" aria-label="Radio group state">
            <mp-radio value="empty">Unselected</mp-radio><mp-radio value="selected">Selected</mp-radio>
          </mp-radio-group>
          <mp-radio-group
            v-model="buttonRadio"
            v-bind="flags"
            variant="enclosed"
            edit-mode="direct"
            aria-label="Radio button group state"
          >
            <mp-radio value="empty">Unselected</mp-radio><mp-radio value="selected">Selected</mp-radio>
          </mp-radio-group>
          <h3>Switch: Four variants, switches and loading</h3>
          <mp-space wrap :size="20">
            <div v-for="v in switchVariants" :key="v" :data-switch-variant="v">
              <p>{{ v }}</p>
              <mp-space direction="column">
                <mp-switch
                  v-model="switches[v]"
                  v-bind="flags"
                  :variant="v"
                  checked-text="On"
                  unchecked-text="Off"
                  :aria-label="`Switch state ${v}`"
                />
                <mp-switch
                  v-bind="flags"
                  :variant="v"
                  checked-text="On"
                  unchecked-text="Off"
                  :aria-label="`Off state ${v}`"
                />
                <mp-switch :variant="v" loading :model-value="true" :aria-label="`Loading switch ${v}`" />
              </mp-space>
            </div>
          </mp-space>
          <h3>Upload text, images and cards in completed, active and failed states.</h3>
          <mp-button @click="resetUploads">Reset upload demo</mp-button>
          <section v-for="kind in listTypes" :key="kind" :data-upload-type="kind">
            <h4>{{ kind }}</h4>
            <mp-upload
              v-model="uploads[kind]"
              :list-type="kind"
              :disabled="flags.disabled"
              :readonly="flags.readonly"
              :auto-upload="false"
              reupload
              :draggable="kind === 'text'"
            />
          </section>
          <p>
            The error switch applies to selection and date controls that support form errors.; Upload Set the file
            upload status to failed.
          </p>
        </section>
      </mp-collapse-item>
    </mp-collapse>
  </section>
</template>

<style scoped>
.control-size-comparison,
.control-size-comparison__states {
  display: grid;
  gap: 24px;
}
.control-size-comparison__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  align-items: start;
  gap: 24px 16px;
}
.control-size-comparison__grid > div {
  min-width: 0;
}
.control-size-comparison__grid p {
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 20px;
}
.control-size-comparison__grid :deep(.mp-input-number),
.control-size-comparison__grid :deep(.mp-auto-complete) {
  width: 100%;
}
</style>
