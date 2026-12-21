<script setup>
import { computed, reactive, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const keyword = ref('')
const activeTab = ref('all')
const createOpen = ref(false)
const draft = reactive({ name: '', region: '华东', owner: '孟帅' })

const items = ref([
  { id: 'ST-201', name: '上海虹桥枢纽换电站', region: '华东', owner: '孟帅', status: '运行中' },
  { id: 'ST-202', name: '苏州工业园超充站', region: '华东', owner: '吴甲明', status: '维护中' },
  { id: 'ST-203', name: '深圳湾科技园换电站', region: '华南', owner: '陈琳', status: '运行中' },
  { id: 'ST-204', name: '广州琶洲会展超充站', region: '华南', owner: '孟帅', status: '建设中' },
])

const filtered = computed(() =>
  items.value.filter((item) => {
    const kw = keyword.value.trim()
    const hitKw = !kw || item.name.includes(kw) || item.id.includes(kw) || item.owner.includes(kw)
    const hitTab = activeTab.value === 'all' || item.status === activeTab.value
    return hitKw && hitTab
  }),
)

function createStation() {
  if (!draft.name.trim()) {return Message.warning('请填写场站名称')}
  items.value.unshift({
    id: `ST-${201 + items.value.length}`,
    name: draft.name.trim(),
    region: draft.region,
    owner: draft.owner,
    status: '建设中',
  })
  draft.name = ''
  createOpen.value = false
  Message.success('已新建场站')
}
function archiveItem(id) {
  items.value = items.value.filter((i) => i.id !== id)
  Message.info(`已归档 ${id}`)
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="场站移动台账列表" :show-back="false">
        <template #extra>
          <mp-button size="sm" status="primary" variant="default" @click="createOpen = true">新建场站</mp-button>
        </template>
        支持关键词检索、状态标签切换与左滑卡片快捷归档
      </mp-page-header>
    </mp-card>

    <mp-search v-model="keyword" placeholder="搜索站名、编号或负责人" />

    <mp-tabs v-model="activeTab" tab-list-aria-label="场站状态">
      <mp-tab-pane name="all" title="全部" />
      <mp-tab-pane name="运行中" title="运行中" />
      <mp-tab-pane name="维护中" title="维护中" />
      <mp-tab-pane name="建设中" title="建设中" />
    </mp-tabs>

    <mp-empty v-if="!filtered.length" description="没有匹配的场站记录" />

    <mp-space v-else direction="column" block size="sm">
      <mp-swipe-cell v-for="item in filtered" :key="item.id" :name="item.id">
        <mp-card :title="item.name" :subtitle="`${item.id} · ${item.region} · 负责人 ${item.owner}`">
          <template #title-action>
            <mp-tag :color="item.status === '运行中' ? 'green' : item.status === '维护中' ? 'orange' : 'blue'" size="sm">
              {{ item.status }}
            </mp-tag>
          </template>
        </mp-card>
        <template #right>
          <mp-button status="danger" style="height: 100%; border-radius: 0" @click="archiveItem(item.id)">
            归档
          </mp-button>
        </template>
      </mp-swipe-cell>
    </mp-space>

    <mp-popup v-model:open="createOpen" placement="bottom">
      <mp-card title="快速新建场站">
        <mp-form :model="draft" layout="horizontal" label-col-flex="4.8rem" item-divider>
          <mp-form-item label="场站名称" required>
            <mp-input v-model="draft.name" variant="standard" placeholder="请输入场站名称" />
          </mp-form-item>
          <mp-form-item label="所属片区">
            <mp-radio-group
              v-model="draft.region"
              variant="enclosed"
              size="sm"
              :options="[
                { label: '华东', value: '华东' },
                { label: '华南', value: '华南' },
              ]"
            />
          </mp-form-item>
        </mp-form>
        <template #footer>
          <mp-space direction="column" block size="xs">
            <mp-button status="primary" variant="default" block @click="createStation">保存场站</mp-button>
            <mp-button variant="outline" block @click="createOpen = false">取消</mp-button>
          </mp-space>
        </template>
      </mp-card>
    </mp-popup>
  </mp-space>
</template>
