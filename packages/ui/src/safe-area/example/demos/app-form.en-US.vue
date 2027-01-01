<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'

const duoViewports = {
  'duo-outer-portrait': {
    label: 'Duo Outer screen portrait',
    width: 382,
    smallHeight: 580,
    largeHeight: 618,
    insets: { top: 0, right: 72, bottom: 34, left: 12 },
  },
  'duo-outer-landscape': {
    label: 'Duo Outer screen landscape',
    width: 594,
    smallHeight: 368,
    largeHeight: 406,
    insets: { top: 0, right: 12, bottom: 21, left: 72 },
  },
  'duo-inner-portrait': {
    label: 'Duo Inner screen portrait',
    width: 669,
    smallHeight: 867,
    largeHeight: 902,
    insets: { top: 0, right: 72, bottom: 20, left: 12 },
  },
  'duo-inner-landscape': {
    label: 'Duo Inner screen landscape',
    width: 951,
    smallHeight: 585,
    largeHeight: 620,
    insets: { top: 0, right: 72, bottom: 20, left: 12 },
  },
  'duo-split-left': {
    label: 'Duo Left split window',
    width: 385,
    smallHeight: 571,
    largeHeight: 609,
    insets: { top: 0, right: 72, bottom: 20, left: 0 },
  },
  'duo-split-right': {
    label: 'Duo Right split window',
    width: 385,
    smallHeight: 571,
    largeHeight: 609,
    insets: { top: 0, right: 0, bottom: 20, left: 72 },
  },
}

const demoVideo =
  'data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQRChYECGFOAZwEAAAAAAA2YEU2bdLlNu4tTq4QVSalmU6yBbk27i1OrhBZUrmtTrIGTTbuLU6uEH0O2dVOsgcFNu4xTq4QcU7trU6yCDYbsrgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmoCrXsYMPQkBEiYRFAzSTTYCGQ2hyb21lV0GGQ2hyb21lFlSua6mup9eBAXPFhxFKCbfD8PiDgQFV7oEBhoVWX1ZQOOCKsIGguoFaU8CBAR9DtnUBAAAAAAAMueeBAKBBi6FBRoEAAADQCwCdASqgAFoACwcIhYWImYSIOAIDVnYD/x9z1j8ryT8FWRyD/IMhAwVjdS3pVaIGazksNYDt/NbPJ5/M/Doi3x8rHhcHxMQk8sZHwSdZuCFhLMjWzlZ1gIyW1kMM0bRS/BWOQgQ4AP7lCYbaXhLEU++83zfJKLUHAfcGQ4o6vlOHjYFvoNAsv7T3fy11J+XU/9J1AGM4ABQLjDz3oJ2C0NKDUnCnxlSS2JHoGMz3BC3JuI/hN5KpQ9mI6jNR24AEhLs4sxjDAf1N8PZOFCuDTF565Z8jBNBb7LCjjlp7jFdqZTubb9B3RnKaBhICShulBrF2R6Jma5PKWerf29oXqbdy/sFhk1B3Vg1vq1zYHbUNtiKTK9oC0WNLeEIzhtD7bwExYJHsTxt7oHfgqTcA/tA+M3kNFTYdXiO1nB3OTu0AdaG/pr3ugQGluFAFAJ0BKqAAWgAKhwiFhYiZhIg4AgAGKA8IdVSa7iHVUmu4h1VJruIdVSa7iHVUmu4hvAD+664AoOuhyIEAYgCxBAAsEcAAHtFgDKfTOqAHXuLhCJ7gBlXEO5weddvyYNby2Y27gnQg/uUQ9CujmlQm7fetJEP6CoJE6OjN304ywn1IAHWhm6aZ7oEBpZQRAgAqEcAAGAAYWC/0AAiAgQAAAPuBAKDFoaKBAMsAcQIAKBHAABgJz8CpgT+wAQ0Gr98fAEAOkgEfy1AAdaGbppnugQGllBECACoRwAAYABhYL/QACICBAAAA+4FioLuhmIEBKgARAgAoEcAAGAAYWC/0AAiAgQAAAHWhm6aZ7oEBpZQRAgAqEcAAGAAYWC/0AAiAgQAAAPuBy6DLoaeBAZIAcQIAJhG4ABgAGpgv9ABP+68EaLkEQEP8aWkL/3kGPktQsAB1oZumme6BAaWUEQIAKhHAABgAGFgv9AAIgIEAAAD7ggEqoEEloUEAgQHzAJEEAC4RaAAe6PNxnlkOrMu+sADQfAO7/45+v7jwLmjudGAEQD/wAMPv3FL3sO4F/0C/6Bf9AxFKbW1tbW1tbW1y/m8yDd6H+t4rL/BEvYzGUeRLvSvBINtLn3CAtz4RFh6QiIVfddg7r0yUGSFtF5Mt4y+O9+7nuyhrqGnk8sXHI5m2VNcuDIAhG7yJXqI9wxfhgIrvBviKHl1tSc+1MN97UmD82U/2nElObVSNSNSpKqRnpzkJWiVpSGQLdRpx641ju/Iwb7j66pQtYb6YTiqqOfDTc6OhKul/LMtp6yecxHOK5X7o+B+pLqg2llnnKnbABc8WZ5ozjXtCAHWhm6aZ7oEBpZQRAgAqEcAAGAAYWC/0AAiAgQAAAPuCAZKgvKGYgQJbABECAC4RvAAYABhYL/QACICBAAAAdaGbppnugQGllBECACoRwAAYABhYL/QACICBAAAA+4IB86BAyaFApYECuwCxAwA8EUQUeyEcbqk6AEYqhSQIHfgAfgIK5WSirGShwLsU0UqH7HNMYQmVR3VPEW79FFwnyBNvFANTpQFaysBDO6VZEsDGZUJ++hn7H5oAv15Set5lV+XDQqNJR3FxEQ6b6oXh+Bie0Fkupofa50Mfhmp+nKCGHAcUwsGTxRmsziw8zCax9cS6WaGrQUNBFuGKAL0E4kEk6AaB49Y4FFE4AHWhmqaY7oEBpZPxAQAqEcAUYABhYL/QACICBAAA+4ICW6DAoZyBAyMAkQIAPBGkABgAGFgv9AAw3VSvriA1xgAAdaGbppnugQGllBECACoRwAAYABhYL/QACICBAAAA+4ICu6DVobGBA4YAEQMAOBFUABgAGvgv9ACCioOazf3oSGCTz40ALXlnIWc8AAAe3W1vDRfhCgAAdaGbppnugQGllBECACoRwAAYABhYL/QACICBAAAA+4IDI6BAlaHxgQPoAFEDADgRMAAYByf1te3IE4FfeCBz7r7CVcGVd6BWTg5do4zzDd07/o6JAA5IUq3Ofi7i3fHxGbvz691eB5vsaZHcGyzhZe/FSWBN3ckcEkeyx4sAWDfLdAkOla5ScY3if9jV++YC9ZuPWEak9QB1oZumme6BAaWUEQIAKhGwABgAGFgv9AAIgIEAAAD7ggOGoNKhroEESQBxAgA4ESwAGAAa+C/0AFiRAniZkOi4Lsfl2nxlces6y+16yF0Rmgc9qAB1oZumme6BAaWUEQIAKhGUABgAGFgv9AAIgIEAAAD7ggPooEEjoUD+gQSzADEEAD4Q7AAac9aEJRE/xkNGRQ68AXOHgZ0txiBJeMEvBI39ALbUJGcSrOFQNi/MnhM6q/u5CkHlSLMYi31DLCuZycLU1iXbyiYx6Bi4kchOUoN7p9gQGPkqgbbXSRzT80pzjGz0+/3qFhXAZ+6qALfocqJ0ntndbuhBNCljTbDlyDxSdCOcsQbKit4vF/B9gPIrflA/rB2/uPcBdPc7h5Yhg6t1gorMHaoaNG0tU2ESYsWh/rvXtHWU5cejXn60xH07jEmAtCz8yHjw4snNhmr8KHgqL0VGqDNW4ufdYbXPvx2nBgxbESHoTHQ5KqeHbPUsdxF6fQk2RMB1oZumme6BAaWUEQIAKhF4ABgAGFgv9AAIgIEAAAD7ggRJoMOhn4EFFwCxAgA+ESgAGAAYoC/0AI0z/pqtUsU6+sAsDgB1oZumme6BAaWUEQIAKhE4ABgAGFgv9AAIgIEAAAD7ggSzoM6hqoEFeQBxAgA+EQQAGAAaOC/0AEOHHEX5eFsAcvHta1FWeSixAj92iBkAAHWhm6aZ7oEBpZQRAgAqEUAAGAAYWC/0AAiAgQAAAPuCBRegQImh5YEF2gDxAgA+EOgAGOCgAMyBQ68AFVgqvKzOViTlaPll7c4S39PirzpZAhaFM6gAjk3MD2Q+XxL1Oz1k/AKXpGG6DFDlj3KitqPDXPahpDsohufOBfEAuCIkE7NHHAIQh43aOgQAdaGbppnugQGllBECACoRJAAYABhYL/QACICBAAAA+4IFeaC7oZeBBkEA8QEAPhFMFGAAYWC/0AAiAgQAAHWhm6aZ7oEBpZQRAgAqEQwAGAAYWC/0AAiAgQAAAPuCBdqgQLShQI+BBqMAcQMAPhDYAB7jRc6ZBMm3PRy4X/Q7Q2X9G7yeeFkI0sSrE2ChP6Wxn/XLjyQhQwV7wRO7T8sF5H73t+kZ+aDccFzEHYN9z2FpjlQixIJPlEXqxy6WdzIFcz90ygfP9VdX2Kweq3mMnOmr+fckqr7sKTulxN2wV6/jUHeFL0akzRuyG/3InZYeGbkxAHWhm6aZ7oEBpZQRAgAqEPQAGAAYWC/0AAiAgQAAAPuCBkGgzaGqgQcGAHECAD4Q3AAYABo4L/QAQ4chkKdQPQCs+VxyS0eOP4PQjp0gf14AdaGappjugQGlk/EBACoRwBRgAGFgv9AAIgIEAAD7ggajoEDwoUDLgQduABEDAD4QsAAYiz8GbRgd+AGpAKALkDxoCwfTeJGBQQHKWZxKsdRgS5ZnfClHY6aSn3kB4OLyF1PytOXrU6MLPGYKEYC8k6kOuJI8i5JOmC1I4dyFSIzwqDz30qTNoa6qUNqujYNuFQ5SDn5ZHGpELonlEOTsKbuVEz6/DEZckVD/O2EBkxvCgosAISIl8bgEVeS3wOkfCVvAQmzEAXK2EWM0JVGyLpIwDwW04P4oZXarJg9vqGiqay4dIB5vzzj0v06vmj6bwgB1oZumme6BAaWUEQIAKhDgABgAGFgv9AAIgIEAAAD7ggcGoOOhq4EHzgCxAgA+EMwAGKHnBKooHfgRQ6HOFAMgbACD7UQmcVb1uRLygn0ZsAB1oa+mre6BAaWosQIAKhDIABhvm/JX/V4BlzWXmgAiBBag0OOltVuX3M4CQQ5jrWAoAPuCB26gQU6hQSmBCDMAEQQAPhCIABs3E0y5W9IvMDWIPj+u/Vxxh9mPnAAiAcRzkIiMPeDNy8Gy8p3PWL5Pjr0+KeeOKvYhv6A/OWzp1J5w4R2m3aqaFaCO9KjrmcOOF1pVJQBKtsmH/DLZvetT4LgsL+qradKOQ5woARN5RFRXnhAYB17d+Y0GsY/OopBDuROWxvxuR/smoyzSkYIiuOuOmviEUAkNWk/vxLCViEnHDOhgpmB+I5xJHO9aCXuEpO/f7fcSQqj50fcwuv+nraXNlNCpgMKawxg6hoBKOAux4ilmpEqJ9OqLbyE5lTM3fVllrMYcIUQmEvJWv5/+GMBLhvWLa/ENYCdK2xNfGnsAw0eOyEy1jRS1U29Q2JqBy6H3fDS8L3t3VGSIbs2fO2Q6JAB1oZumme6BAaWUEQIAKhDEABgAGFgv9AAIgIEAAAD7ggfOHFO7a427i7OBALeG94EB8YHB'

const form = ref(null)
const disabled = ref(false)
const readonly = ref(false)
const readPretty = ref(false)
const editMode = ref('direct')
const fieldVariant = ref('outline')
const fieldSize = ref('md')
const calendarMode = ref('page')
const calendarZone = ref('Asia/Shanghai')
const rangeLock = ref('none')
const dateScenario = ref('cross-month')
const rangeLocks = computed(() => [
  rangeLock.value === 'start' || rangeLock.value === 'both',
  rangeLock.value === 'end' || rangeLock.value === 'both',
])
const guardMode = ref('allow')
const guardedOpen = ref(false)
const guardedPopup = ref(null)
const guardMessage = ref('')
async function beforeClose({ reason }, _done, { signal }) {
  guardMessage.value = `Checking: ${reason}`
  await new Promise((resolve) => {
    const timer = setTimeout(resolve, 500)
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer)
        resolve()
      },
      { once: true },
    )
  })
  if (signal.aborted) {
    return false
  }
  if (guardMode.value === 'error') {
    throw new Error('Simulate failed close check')
  }
  guardMessage.value = `${reason}: ${guardMode.value === 'allow' ? 'Allow closing' : 'Keep popup and draft'}`
  return guardMode.value === 'allow'
}
const result = ref('')
const uploadScenario = ref('success')
const uploadLayout = ref('picture-card')
const protectFiles = ref(false)
const uploadTimers = new Set()
const failedUploads = new Set()
const model = reactive({
  name: '',
  phone: '13800000000',
  city: 'shanghai',
  location: ['east', 'shanghai'],
  date: '2026-11-01',
  zonedAppointment: Date.parse('2026-11-01T03:30:00Z'),
  tripRange: [Date.parse('2026-10-31T14:30:00Z'), Date.parse('2026-11-02T15:00:00Z')],
  time: '10:30:00',
  passengers: 2,
  service: 'test-drive',
  features: ['charging'],
  notice: true,
  note: '',
  files: [],
})
const instantDescription = computed(() => {
  if (model.zonedAppointment == null || !Number.isFinite(new Date(model.zonedAppointment).getTime())) {
    return 'No instant selected'
  }
  const date = new Date(model.zonedAppointment)
  return `${date.toISOString()}；${new Intl.DateTimeFormat('zh-CN', { timeZone: calendarZone.value, dateStyle: 'short', timeStyle: 'long' }).format(date)}`
})
const cities = [
  { label: 'Shanghai', value: 'shanghai' },
  { label: 'Beijing', value: 'beijing' },
  { label: 'Guangzhou (not available yet)', value: 'guangzhou', disabled: true },
]
watch(dateScenario, (scenario) => {
  const presets = {
    'cross-month': ['America/New_York', '2026-10-31T14:30:00Z', '2026-11-02T15:00:00Z'],
    'dst-gap': ['America/New_York', '2026-03-08T06:30:00Z', '2026-03-08T07:30:00Z'],
    'dst-fold': ['America/New_York', '2026-11-01T05:30:00Z', '2026-11-01T07:30:00Z'],
    'dst-fold-late': ['America/New_York', '2026-11-01T06:30:00Z', '2026-11-01T07:30:00Z'],
    'dst-half-hour': ['Australia/Lord_Howe', '2026-10-03T15:00:00Z', '2026-10-03T16:00:00Z'],
  }
  const [zone, start, end] = presets[scenario]
  calendarZone.value = zone
  model.zonedAppointment = Date.parse(start)
  model.tripRange = [Date.parse(start), Date.parse(end)]
})
const locations = [
  {
    label: 'East China',
    value: 'east',
    children: [
      { label: 'Shanghai', value: 'shanghai' },
      { label: 'Hangzhou', value: 'hangzhou' },
    ],
  },
]
const requiredName = [(value) => Boolean(value?.trim()) || 'Enter a contact name.']
function reset() {
  form.value?.reset()
  result.value = ''
}
function uploadRequest(file, { signal, onProgress }) {
  // Local transport exercises the actual uploader lifecycle; no file is transmitted.
  const shouldFail = uploadScenario.value === 'retry' && !failedUploads.has(file.uid)
  let percent = 0
  return new Promise((resolve, reject) => {
    const stop = () => {
      clearInterval(timer)
      uploadTimers.delete(timer)
    }
    const timer = setInterval(() => {
      percent = Math.min(100, percent + (uploadScenario.value === 'slow' ? 5 : 25))
      onProgress(percent)
      if (percent < 100) {
        return
      }
      stop()
      if (shouldFail) {
        failedUploads.add(file.uid)
        reject(new Error('Simulated failure. Try again.'))
      } else {
        resolve({ local: true })
      }
    }, 200)
    uploadTimers.add(timer)
    signal.addEventListener(
      'abort',
      () => {
        stop()
        reject(new DOMException('Aborted', 'AbortError'))
      },
      { once: true },
    )
  })
}
function addDemoVideo() {
  if (disabled.value || readonly.value || readPretty.value || model.files.length >= 3) {
    return
  }
  model.files.push({
    uid: `demo-video-${Date.now()}`,
    name: 'Test drive introduction.webm',
    type: 'video/webm',
    url: demoVideo,
    duration: 2,
    status: 'success',
    percent: 100,
  })
}
function rejected(files) {
  const reasons = {
    'max-files': 'At most 3 attachments',
    'max-file-size': 'Maximum file size 5MB',
    accept: 'Unsupported file type',
  }
  result.value = files.map(({ reason }) => reasons[reason] || 'Attachment failed validation').join('; ')
}
const orientation = ref('portrait')
const viewportPreset = ref('portrait')
const viewportHeightMode = ref('small')
const duoViewport = computed(() => duoViewports[viewportPreset.value])
const insets = reactive({ top: 24, right: 0, bottom: 34, left: 0 })
const previewRoot = ref(null)
const previewScroll = ref(null)
const nativeSize = ref(false)
const availableWidth = ref(390)
const viewportWidth = computed(() => duoViewport.value?.width ?? (orientation.value === 'landscape' ? 844 : 390))
const viewportHeight = computed(() =>
  duoViewport.value
    ? viewportHeightMode.value === 'large'
      ? duoViewport.value.largeHeight
      : duoViewport.value.smallHeight
    : orientation.value === 'landscape'
      ? 390
      : 720,
)
const previewScale = computed(() => (nativeSize.value ? 1 : Math.min(1, availableWidth.value / viewportWidth.value)))
const canvasStyle = computed(() => ({
  width: `${viewportWidth.value * previewScale.value}px`,
  height: `${viewportHeight.value * previewScale.value}px`,
}))
const measurements = ref(null)
const effectiveInsets = computed(() =>
  Object.fromEntries(
    Object.entries(insets).map(([side, value]) => [side, Math.max(0, Math.min(120, Number(value) || 0))]),
  ),
)
const previewStyle = computed(() => ({
  width: `${viewportWidth.value}px`,
  transform: `scale(${previewScale.value})`,
  height: `${viewportHeight.value}px`,
  ...Object.fromEntries(
    Object.entries(effectiveInsets.value).map(([side, value]) => [`--mp-safe-area-${side}`, `${value}px`]),
  ),
  '--mp-field-presentation-viewport-max-height': `${viewportHeight.value - effectiveInsets.value.top}px`,
}))
function preset(value) {
  if (value === 'duo-right' || value === 'duo-left') {
    if (!duoViewport.value) {
      viewportPreset.value = 'duo-outer-portrait'
    }
    const selected = duoViewports[viewportPreset.value]
    orientation.value = selected.width > selected.smallHeight ? 'landscape' : 'portrait'
    Object.assign(insets, selected.insets, value === 'duo-right' ? { left: 12, right: 72 } : { left: 72, right: 12 })
    return
  }
  if (duoViewports[value]) {
    viewportPreset.value = value
    const selected = duoViewports[value]
    orientation.value = selected.width > selected.smallHeight ? 'landscape' : 'portrait'
    Object.assign(insets, selected.insets)
    return
  }
  if (value === 'zero') {
    Object.assign(insets, { top: 0, right: 0, bottom: 0, left: 0 })
    return
  }
  viewportPreset.value = value
  orientation.value = value === 'landscape' ? 'landscape' : 'portrait'
  Object.assign(
    insets,
    value === 'landscape' ? { top: 0, right: 44, bottom: 21, left: 44 } : { top: 24, right: 0, bottom: 34, left: 0 },
  )
}
function measure() {
  const root = previewRoot.value
  if (previewScroll.value) {
    availableWidth.value = Math.max(1, previewScroll.value.clientWidth - 4)
  }
  if (!root) {
    return
  }
  const style = (selector) => getComputedStyle(root.querySelector(selector))
  const shell = style('.brand-form-shell')
  const footer = style('.brand-form-footer')
  const nested = style('.brand-form-footer-nested')
  const panel = [...root.querySelectorAll('.mp-field-presentation__panel')].find(
    (el) => el.getBoundingClientRect().height > 0,
  )
  measurements.value = {
    top: parseFloat(shell.paddingTop),
    right: parseFloat(shell.paddingRight),
    left: parseFloat(shell.paddingLeft),
    footer: parseFloat(footer.paddingBottom),
    nested: parseFloat(nested.paddingBottom),
    panelBase: panel ? parseFloat(getComputedStyle(panel).getPropertyValue('--mp-field-presentation-padding')) : 8,
    panel: panel
      ? ['paddingLeft', 'paddingRight', 'paddingBottom'].map((key) => parseFloat(getComputedStyle(panel)[key]))
      : null,
  }
}
const noDuplicate = computed(
  () =>
    measurements.value &&
    measurements.value.footer === effectiveInsets.value.bottom &&
    measurements.value.nested === 0 &&
    measurements.value.top === effectiveInsets.value.top &&
    measurements.value.left === effectiveInsets.value.left &&
    measurements.value.right === effectiveInsets.value.right &&
    (!measurements.value.panel ||
      measurements.value.panel.every(
        (value, i) => value === measurements.value.panelBase + effectiveInsets.value[['left', 'right', 'bottom'][i]],
      )),
)
let resizeObserver
let mutationObserver
onMounted(() => {
  resizeObserver = new ResizeObserver(measure)
  resizeObserver.observe(previewRoot.value)
  resizeObserver.observe(previewScroll.value)
  mutationObserver = new MutationObserver(measure)
  mutationObserver.observe(previewRoot.value, { attributes: true, childList: true, subtree: true })
  measure()
})
watch([effectiveInsets, orientation, viewportWidth, viewportHeight], async () => {
  await nextTick()
  measure()
})
onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
  uploadTimers.forEach(clearInterval)
})
defineExpose({
  model,
  form,
  insets,
  orientation,
  measurements,
  preset,
  viewportPreset,
  viewportHeightMode,
  viewportWidth,
  viewportHeight,
  calendarMode,
  calendarZone,
  rangeLock,
  dateScenario,
  guardedOpen,
  guardedPopup,
  guardMode,
})
</script>

<template>
  <section class="brand-form-demo" aria-label="Complete booking form">
    <h2>App Page with fixed submit bar</h2>
    <p>Choose the orientation and safe area. Open a field to see how the popup avoids the striped edges.</p>
    <section class="brand-form-simulation" aria-label="App Simulate safe area">
      <h3>App Simulate safe area</h3>
      <p>
        Input CSS px.Stripes mark the safe area. The submit bar stays at the preview bottom. The preview scales to fit
        by default. Scroll horizontally at actual size.
      </p>
      <mp-space wrap>
        <mp-button @click="preset('portrait')">Portrait notch</mp-button>
        <mp-button @click="preset('landscape')">Landscape notch</mp-button>
        <mp-button @click="preset('duo-right')">Duo Right inset (simulated)</mp-button>
        <mp-button @click="preset('duo-left')">Duo Left inset (simulated)</mp-button>
        <mp-button @click="preset('zero')">Zero all insets</mp-button>
      </mp-space>
      <mp-space wrap aria-label="Duo Viewport preset">
        <mp-button
          v-for="(device, key) in duoViewports"
          :key="key"
          :aria-pressed="viewportPreset === key"
          @click="preset(key)"
          >{{ device.label }}</mp-button
        >
      </mp-space>
      <mp-radio-group
        v-if="duoViewport"
        v-model="viewportHeightMode"
        aria-label="Safari Toolbar state"
        :options="[
          { label: 'Toolbar expanded (small viewport)', value: 'small' },
          { label: 'Toolbar collapsed (large viewport)', value: 'large' },
        ]"
        variant="enclosed"
        size="sm"
      />
      <p>
        Toggle Duo A preset updates the viewport and all four simulated insets. Dimensions reference Safari 27.1 of CSS
        Safari Avoid applying the inset twice for a system sidebar.
      </p>
      <mp-checkbox v-model="nativeSize">View actual size (scroll horizontally)</mp-checkbox>
      <p>
        {{ duoViewport?.label ?? (orientation === 'landscape' ? 'Landscape' : 'Portrait') }} · {{ viewportWidth }} ×
        {{ viewportHeight }} CSS px · Show {{ Math.round(previewScale * 100) }}%
      </p>
      <div class="brand-form-insets">
        <div v-for="(label, side) in { top: 'Top', right: 'Right side', bottom: 'Bottom', left: 'Left' }" :key="side">
          <span>{{ label }} inset（px）</span>
          <mp-input-number
            v-model="insets[side]"
            :aria-label="`${label} inset`"
            :min="0"
            :max="120"
            edit-mode="direct"
          />
        </div>
      </div>
      <p v-if="measurements" role="status" aria-label="Safe area measurements">
        Page inset: top {{ measurements.top }} / Right {{ measurements.right }} / Left {{ measurements.left }}px; Submit
        bar bottom {{ measurements.footer }}px, Nested safe areas {{ measurements.nested }}px.
        <strong>{{ noDuplicate ? 'Check passed. No duplicate spacing.' : 'Checking spacing' }}</strong>
        <br />Edit popup:
        {{
          measurements.panel
            ? `Left ${measurements.panel[0]} / Right ${measurements.panel[1]} / Down ${measurements.panel[2]}px (Includes the original panel ${measurements.panelBase}px Spacing)`
            : 'Open the field to inspect its spacing.'
        }}
      </p>
      <p>
        Mount the popup inside this simulated viewport and apply separately inset; Simulated values are scoped to this
        example.
      </p>
    </section>
    <mp-collapse class="brand-form-options"
      ><mp-collapse-item title="More form options (status, date, uploads and closing)" name="details">
        <mp-space wrap>
          <mp-checkbox v-model="disabled">Disable form</mp-checkbox>
          <mp-checkbox v-model="readonly">Read-only form</mp-checkbox>
          <mp-checkbox v-model="readPretty">Reading</mp-checkbox>
        </mp-space>
        <mp-form-item layout="vertical" size="sm" label="Form field variant">
          <mp-radio-group
            v-model="fieldVariant"
            aria-label="Form field variant"
            :options="[
              { label: 'outline Outline', value: 'outline' },
              { label: 'filled Fill', value: 'filled' },
              { label: 'standard Underline', value: 'standard' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <mp-form-item layout="vertical" size="sm" label="Form control size">
          <mp-radio-group
            v-model="fieldSize"
            aria-label="Form control size"
            :options="['xs', 'sm', 'md', 'lg', 'xl'].map((value) => ({ label: value, value }))"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <mp-form-item layout="vertical" size="sm" label="Field editing mode">
          <mp-radio-group
            v-model="editMode"
            aria-label="Field editing mode"
            :options="[
              { label: 'Direct', value: 'direct' },
              { label: 'Save after confirming the popup', value: 'popup' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>

        <mp-form-item layout="vertical" size="sm" label="Calendar interaction mode">
          <mp-radio-group
            v-model="calendarMode"
            aria-label="Calendar interaction mode"
            :options="[
              { label: 'Paged calendar', value: 'page' },
              { label: 'Virtual scrolling across months (ten years)', value: 'scroll' },
              { label: 'Single-row week calendar', value: 'line' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <mp-form-item layout="vertical" size="sm" label="Calendar time zone">
          <mp-radio-group
            v-model="calendarZone"
            aria-label="Calendar time zone"
            :options="[
              { label: 'Shanghai UTC+8', value: 'Asia/Shanghai' },
              { label: 'New York (observes daylight saving time)', value: 'America/New_York' },
              { label: 'UTC', value: 'UTC' },
              { label: 'Lord Howe Island (half-hour daylight saving shift)', value: 'Australia/Lord_Howe' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <p>Current instant: {{ instantDescription }}</p>
        <p>
          Calendar strings use {{ calendarZone }} local date interpretation; Date／The timestamp represents the same
          instant.
        </p>
        <mp-form-item layout="vertical" size="sm" label="Date and time example">
          <mp-radio-group
            v-model="dateScenario"
            aria-label="Date and time example"
            :options="[
              { label: 'Trip spanning months', value: 'cross-month' },
              { label: 'New York spring transition', value: 'dst-gap' },
              { label: 'Repeated time in New York in autumn', value: 'dst-fold' },
              { label: 'Second occurrence in New York in autumn 01:30', value: 'dst-fold-late' },
              { label: 'Half-hour daylight saving shift', value: 'dst-half-hour' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <mp-form-item layout="vertical" size="sm" label="Lock range endpoints">
          <mp-radio-group
            v-model="rangeLock"
            aria-label="Lock range endpoints"
            :options="[
              { label: 'Both endpoints editable', value: 'none' },
              { label: 'Lock start', value: 'start' },
              { label: 'Lock end', value: 'end' },
              { label: 'Both endpoints locked', value: 'both' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <mp-form-item layout="vertical" size="sm" label="Close inspection results">
          <mp-radio-group
            v-model="guardMode"
            aria-label="Close inspection results"
            :options="[
              { label: 'Allow after delay', value: 'allow' },
              { label: 'Reject after delay', value: 'reject' },
              { label: 'Check failed', value: 'error' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <mp-button @click="guardedOpen = true">Open async close validation popup</mp-button>
        <mp-button @click="guardedOpen = false">Close validation popup externally</mp-button>
        <mp-button @click="guardedPopup?.close()">Close validation popup through the instance</mp-button>
        <p role="status">{{ guardMessage }}</p>
        <mp-popup
          ref="guardedPopup"
          v-model:open="guardedOpen"
          placement="bottom"
          :before-close="beforeClose"
          :popup-container="previewRoot || undefined"
          swipe-to-close
          close-on-route-change
          safe-area-inset-bottom
          aria-label="Validate before closing asynchronously"
          @close-error="guardMessage = 'Check failed. Popup and draft retained.'"
        >
          <template #default="{ close, pending }">
            <div class="brand-form-guard">
              <header data-popup-swipe-handle>Drag here to close · Asynchronous guard</header>
              <p>
                Mask, Esc, Route, dropdown, button, instance method or external open Both use the same check. Repeated
                activation is ignored while waiting.
              </p>
              <mp-input default-value="Draft retained after close was rejected" aria-label="Close validation draft" />
              <mp-button :disabled="pending" @click="close('close', $event)">{{
                pending ? 'Checking…' : 'Close popup'
              }}</mp-button>
              <mp-button :disabled="pending" @click="guardedOpen = false">Configure externally open=false</mp-button>
              <mp-button :disabled="pending" @click="guardedPopup?.close()">Instance close()</mp-button>
            </div>
          </template>
        </mp-popup>
        <mp-form-item layout="vertical" size="sm" label="Upload demo">
          <mp-radio-group
            v-model="uploadScenario"
            aria-label="Upload demo"
            :options="[
              { label: 'Upload complete', value: 'success' },
              { label: 'First attempt fails. Retry succeeds.', value: 'retry' },
              { label: 'Slow progress, cancelable', value: 'slow' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>
        <mp-form-item layout="vertical" size="sm" label="Attachment layout">
          <mp-radio-group
            v-model="uploadLayout"
            aria-label="Attachment layout"
            :options="[
              { label: 'Image card', value: 'picture-card' },
              { label: 'Media list', value: 'picture' },
              { label: 'File list', value: 'text' },
            ]"
            variant="enclosed"
            size="sm"
          />
        </mp-form-item>

        <mp-button :disabled="disabled || readonly || readPretty || model.files.length >= 3" @click="addDemoVideo"
          >Add 2 second demo video</mp-button
        >
        <mp-checkbox v-model="protectFiles">Protect existing attachments (block replacement and removal)</mp-checkbox>
        <p>
          Replace attachments individually. Canceling or failing validation keeps the original file. Drag down from the
          title area to close and discard the unconfirmed draft.
        </p>
      </mp-collapse-item></mp-collapse
    >

    <div ref="previewScroll" class="brand-form-preview-scroll">
      <div class="brand-form-preview-canvas" :style="canvasStyle">
        <div
          ref="previewRoot"
          class="brand-form-screen"
          :style="previewStyle"
          :data-orientation="orientation"
          :data-viewport-preset="viewportPreset"
          aria-label="Simulate App Viewport"
        >
          <mp-safe-area class="brand-form-shell" :edges="['top', 'right', 'left']">
            <mp-form
              ref="form"
              class="brand-form-screen-form"
              novalidate
              :model="model"
              :size="fieldSize"
              :disabled="disabled"
              :readonly="readonly"
              :read-pretty="readPretty"
              :edit-mode="editMode"
              layout="vertical"
              @submit-success="result = 'Appointment details validated (local demo)'"
              @submit-failed="result = 'Check the required information.'"
            >
              <div class="brand-form-fields">
                <mp-form-item field="name" label="Contact" required :rules="requiredName">
                  <mp-input
                    v-model="model.name"
                    :variant="fieldVariant"
                    :popup-container="previewRoot || undefined"
                    aria-label="Contact"
                    placeholder="Enter a name"
                    clearable
                  />
                </mp-form-item>
                <mp-form-item
                  field="phone"
                  label="Mobile number"
                  help="Used only to contact you about this appointment."
                >
                  <mp-input
                    v-model="model.phone"
                    :variant="fieldVariant"
                    :popup-container="previewRoot || undefined"
                    aria-label="Mobile number"
                    type="tel"
                  />
                </mp-form-item>
                <mp-form-item field="city" label="Appointment city">
                  <mp-select
                    v-model="model.city"
                    :variant="fieldVariant"
                    :popup-container="previewRoot || undefined"
                    :options="cities"
                    :need-confirm="editMode === 'popup'"
                    aria-label="Appointment city"
                  />
                </mp-form-item>
                <mp-form-item field="location" label="Experience center">
                  <mp-cascader
                    v-model="model.location"
                    :variant="fieldVariant"
                    :popup-container="previewRoot || undefined"
                    :options="locations"
                    :need-confirm="editMode === 'popup'"
                    path-mode
                    aria-label="Experience center"
                  />
                </mp-form-item>
                <mp-form-item
                  field="date"
                  label="Appointment date"
                  :help="
                    calendarMode === 'scroll'
                      ? 'Optional 2021–2030 years. Months render on demand.'
                      : 'Optional 2026 year 11 Month'
                  "
                  ><mp-date
                    v-model="model.date"
                    :interactive-mode="calendarMode"
                    :time-zone="calendarZone"
                    :popup-container="previewRoot || undefined"
                    :variant="fieldVariant"
                    :min="calendarMode === 'scroll' ? '2021-01-01' : '2026-11-01'"
                    :max="calendarMode === 'scroll' ? '2030-12-31' : '2026-11-30'"
                    aria-label="Appointment date"
                /></mp-form-item>
                <mp-form-item
                  field="zonedAppointment"
                  label="Cross-time-zone appointment"
                  help="The timestamp represents the same instant. Switching time zones changes the displayed date and time."
                >
                  <mp-date
                    v-model="model.zonedAppointment"
                    :time-zone="calendarZone"
                    show-time
                    :interactive-mode="calendarMode"
                    value-format="timestamp"
                    :popup-container="previewRoot || undefined"
                    aria-label="Cross-time-zone appointment"
                    :variant="fieldVariant"
                  />
                </mp-form-item>
                <mp-form-item
                  field="tripRange"
                  label="Trip dates"
                  help="Across months／Daylight saving range: locked endpoints are fixed. Cancel keeps the original value. Confirm to save."
                >
                  <mp-date-range
                    v-model="model.tripRange"
                    show-time
                    value-format="timestamp"
                    :time-zone="calendarZone"
                    :interactive-mode="calendarMode"
                    :disabled="rangeLocks"
                    :popup-container="previewRoot || undefined"
                    aria-label="Trip dates"
                    :variant="fieldVariant"
                  />
                </mp-form-item>
                <mp-form-item field="time" label="Appointment time" help="09:00–18:00, Every 15 minute intervals"
                  ><mp-time
                    v-model="model.time"
                    :popup-container="previewRoot || undefined"
                    :variant="fieldVariant"
                    min="09:00:00"
                    max="18:00:00"
                    :step="{ minute: 15, second: 60 }"
                    aria-label="Appointment time"
                /></mp-form-item>
                <mp-form-item field="passengers" label="Party size"
                  ><mp-input-number
                    v-model="model.passengers"
                    :variant="fieldVariant"
                    :popup-container="previewRoot || undefined"
                    :min="1"
                    :max="6"
                    aria-label="Party size"
                /></mp-form-item>
                <mp-form-item field="service" label="Project">
                  <mp-radio-group v-model="model.service" :popup-container="previewRoot || undefined">
                    <mp-radio value="test-drive">Test drive experience</mp-radio
                    ><mp-radio value="showroom">Vehicle preview</mp-radio>
                  </mp-radio-group>
                </mp-form-item>
                <mp-form-item field="features" label="Services of interest">
                  <mp-checkbox-group v-model="model.features" :popup-container="previewRoot || undefined">
                    <mp-checkbox value="charging">Charging services</mp-checkbox
                    ><mp-checkbox value="finance">Financing options</mp-checkbox>
                  </mp-checkbox-group>
                </mp-form-item>
                <mp-form-item field="notice" label="Receive appointment reminders"
                  ><mp-switch
                    v-model="model.notice"
                    :popup-container="previewRoot || undefined"
                    aria-label="Receive appointment reminders"
                /></mp-form-item>
                <mp-form-item field="note" label="Other requests"
                  ><mp-textarea
                    v-model="model.note"
                    :variant="fieldVariant"
                    :popup-container="previewRoot || undefined"
                    aria-label="Other requests"
                    placeholder="Examples: child seat or accessibility requirements"
                    :max-length="200"
                    show-word-limit
                /></mp-form-item>
                <mp-form-item
                  field="files"
                  label="Additional attachments"
                  help="Uploads are simulated locally. Maximum: 3 files, each 5MB.Toggle failure, slow progress or attachment layout above."
                  ><mp-upload
                    v-model="model.files"
                    reupload
                    :before-remove="() => !protectFiles"
                    resolve-type="data-url"
                    :popup-container="previewRoot || undefined"
                    :list-type="uploadLayout"
                    :request="uploadRequest"
                    :max-files="3"
                    :max-file-size="5 * 1024 * 1024"
                    multiple
                    @rejected="rejected"
                /></mp-form-item>
                <mp-form-item label="Compare states" edit-mode="direct" :read-pretty="false">
                  <mp-space direction="column" :size="12">
                    <mp-input
                      :variant="fieldVariant"
                      :popup-container="previewRoot || undefined"
                      model-value="Non-editable example"
                      disabled
                      aria-label="Disable fields"
                    />
                    <mp-input
                      :variant="fieldVariant"
                      :popup-container="previewRoot || undefined"
                      model-value="Copyable read-only content"
                      readonly
                      aria-label="Readonly field"
                    />
                    <mp-input
                      :variant="fieldVariant"
                      :popup-container="previewRoot || undefined"
                      model-value="Invalid format"
                      status="danger"
                      aria-label="Invalid field"
                    />
                  </mp-space>
                </mp-form-item>
                <p role="status" aria-live="polite">{{ result }}</p>
                <mp-collapse
                  ><mp-collapse-item title="Current form data" name="details">
                    <pre aria-label="Form data">{{ JSON.stringify(model, null, 2) }}</pre>
                  </mp-collapse-item></mp-collapse
                >
              </div>
              <mp-safe-area class="brand-form-footer" :edges="['bottom']">
                <mp-safe-area class="brand-form-footer-nested" :edges="['bottom']">
                  <mp-space direction="column" :size="12">
                    <mp-button
                      status="primary"
                      variant="default"
                      block
                      html-type="submit"
                      :disabled="disabled || readonly || readPretty"
                      >Book appointment</mp-button
                    >
                    <mp-button block @click="reset">Reset form</mp-button>
                  </mp-space>
                </mp-safe-area>
              </mp-safe-area>
            </mp-form>
          </mp-safe-area>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.brand-form-demo {
  min-width: 0;
}
.brand-form-guard {
  padding: 16px;
  background: var(--mp-sys-color-surface-overlay);
}
.brand-form-guard header {
  padding-block: 16px;
  font-weight: 600;
}
.brand-form-simulation {
  padding: 16px;
  margin-block: 16px;
  border: 1px solid var(--mp-sys-color-border-default);
  border-radius: var(--mp-sys-radius-md);
}
.brand-form-options {
  margin-block: 16px;
  padding: 12px 16px;
  border: 1px solid var(--mp-sys-color-border-default);
  border-radius: var(--mp-sys-radius-md);
}

.brand-form-insets {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-block: 16px;
}
.brand-form-insets > div {
  min-width: 0;
}
.brand-form-preview-scroll {
  max-width: 100%;
  overflow-x: auto;
  padding: 2px;
}
.brand-form-preview-canvas {
  position: relative;
  overflow: hidden;
}
.brand-form-screen {
  position: absolute;
  inset: 0 auto auto 0;
  transform-origin: top left;
  isolation: isolate;
  overflow: hidden;
  box-sizing: border-box;
  border: 1px solid var(--mp-sys-color-border-strong);
  color: var(--mp-sys-color-content-primary);
  background: repeating-linear-gradient(
    135deg,
    var(--mp-sys-color-surface-muted) 0 6px,
    var(--mp-sys-color-border-subtle) 6px 12px
  );
}
.brand-form-shell {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.brand-form-screen-form {
  min-height: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  background: var(--mp-sys-color-surface-page);
}
.brand-form-fields {
  min-height: 0;
  flex: 1;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 16px;
}
.brand-form-footer {
  background: repeating-linear-gradient(
    135deg,
    var(--mp-sys-color-surface-muted) 0 6px,
    var(--mp-sys-color-border-subtle) 6px 12px
  );
  flex-shrink: 0;
  border-top: 1px solid var(--mp-sys-color-border-default);
}
.brand-form-footer-nested {
  background: var(--mp-sys-color-surface-default);
}
.brand-form-footer-nested > * {
  padding: 12px;
}
</style>
