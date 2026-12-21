<script setup>
import { computed, ref } from 'vue'
import { Message } from '@maple-design/ui-vue'

const mode = ref('success')

const configs = {
  success: {
    status: 'success',
    title: '现场抢修工单已办结',
    subtitle: '单号 WO-2026-8812 · 排障照片与恢复报文已同步至调度中心',
    primary: '返回移动工单列表',
    secondary: '查看办结电子回执',
  },
  offline: {
    status: 'danger',
    title: '地下场站网络连接异常',
    subtitle: '当前移动网络信号较弱，核验数据暂未上传成功，请移动至信号良好区域重试。',
    primary: '立即重试上传',
    secondary: '暂存为本地离线草稿',
  },
  forbidden: {
    status: 'warning',
    title: '403 暂无远程控制权限',
    subtitle: '当前账号仅具巡检只读权限，需申请「现场运维工程师」角色授权后方可下发指令。',
    primary: '一键发起权限申请',
    secondary: '联系当班值班长',
  },
}

const current = computed(() => configs[mode.value])

function act(label) {
  Message.info(`执行操作：${label}`)
}
</script>

<template>
  <mp-space direction="column" block size="md">
    <mp-card>
      <mp-page-header title="移动结果与异常恢复反馈" :show-back="false">
        覆盖办结回执、户外弱网重试、403 权限申请与搜索空状态
      </mp-page-header>
    </mp-card>

    <mp-tabs v-model="mode" variant="capsule" tab-list-aria-label="结果状态场景">
      <mp-tab-pane name="success" title="办结成功回执" />
      <mp-tab-pane name="offline" title="弱网连接异常" />
      <mp-tab-pane name="forbidden" title="403 权限拦截" />
      <mp-tab-pane name="empty" title="搜索结果为空" />
    </mp-tabs>

    <mp-card v-if="mode === 'empty'">
      <mp-empty description="当前筛选条件下未找到匹配的附近场站">
        <mp-button status="primary" variant="default" size="sm" @click="act('清空全部筛选条件')">
          清空全部筛选条件
        </mp-button>
      </mp-empty>
    </mp-card>

    <mp-card v-else>
      <mp-result :status="current.status" :title="current.title" :subtitle="current.subtitle">
        <template #extra>
          <mp-space direction="column" block size="xs">
            <mp-button status="primary" variant="default" block @click="act(current.primary)">
              {{ current.primary }}
            </mp-button>
            <mp-button variant="outline" block @click="act(current.secondary)">
              {{ current.secondary }}
            </mp-button>
          </mp-space>
        </template>
      </mp-result>
    </mp-card>
  </mp-space>
</template>
