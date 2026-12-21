<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import OrganizedResponsivePanels from './../../date/example/demos/responsive-panels.vue'
import EnglishResponsivePanels from './../../date/example/demos/en-US/responsive-panels.vue'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEnglish from './demos/appearance-lab.en-US.vue'
import BasicUsageDemo from './demos/basic-usage.vue'
import ContractDemo from './demos/boundaries.vue'
import CalendarModeDemo from './demos/calendar-mode.vue'
import DateTimeDemo from './demos/date-time.vue'
import EnBasicUsageDemo from './demos/en-US/basic-usage.vue'
import EnContractDemo from './demos/en-US/boundaries.vue'
import EnCalendarModeDemo from './demos/en-US/calendar-mode.vue'
import EnDateTimeDemo from './demos/en-US/date-time.vue'
import EnEndpointLockDemo from './demos/en-US/endpoint-lock.vue'
import EnEntryBoundaryDemo from './demos/en-US/entry-boundary.vue'
import EnFieldPanelToolsDemo from './demos/en-US/field-panel-tools.vue'
import EnPickerBasicDemo from './demos/en-US/picker-basic.vue'
import EnPickerCalendarDemo from './demos/en-US/picker-calendar.vue'
import EnPickerDateTimeDemo from './demos/en-US/picker-date-time.vue'
import EnPickerReadonlyDemo from './demos/en-US/picker-readonly.vue'
import EnPickerTypeDemo from './demos/en-US/picker-type.vue'
import EnRejectedCloseDemo from './demos/en-US/rejected-close.vue'
import EnSeparatorDemo from './demos/en-US/separator.vue'
import EnTextEntryDemo from './demos/en-US/text-entry.vue'
import EnTypeDemo from './demos/en-US/type.vue'
import EnWithFormItemDemo from './demos/en-US/with-form-item.vue'
import NewDateScenariosEn from './demos/en-US/zoned-range.vue'
import EndpointLockDemo from './demos/endpoint-lock.vue'
import EntryBoundaryDemo from './demos/entry-boundary.vue'
import FieldPanelToolsDemo from './demos/field-panel-tools.vue'
import GroupedOpenTriggerTargetDemo from './demos/open-trigger-target.vue'
import GroupedOpenTriggerTargetDemoEnglish from './demos/open-trigger-target.en-US.vue'
import PassthroughOptionsDemo from './demos/passthrough-options.vue'
import PassthroughOptionsDemoEnglish from './demos/passthrough-options.en-US.vue'
import PickerBasicDemo from './demos/picker-basic.vue'
import PickerCalendarDemo from './demos/picker-calendar.vue'
import PickerDateTimeDemo from './demos/picker-date-time.vue'
import PickerReadonlyDemo from './demos/picker-readonly.vue'
import PickerTypeDemo from './demos/picker-type.vue'
import ReferenceClearDemo from './demos/reference-clear.vue'
import ReferenceClearDemoEnglish from './demos/reference-clear.en-US.vue'
import RejectedCloseDemo from './demos/rejected-close.vue'
import SeparatorDemo from './demos/separator.vue'
import OrganizedStateLab from './demos/state-lab.vue'
import ReviewRequestedDemo from './demos/string-values.vue'
import TextEntryDemo from './demos/text-entry.vue'
import TypeDemo from './demos/type.vue'
import WithFormItemDemo from './demos/with-form-item.vue'
import NewDateScenarios from './demos/zoned-range.vue'

import MonthRange from './demos/month-range.vue'
import EnMonthRange from './demos/en-US/month-range.vue'
import YearRange from './demos/year-range.vue'
import EnYearRange from './demos/en-US/year-range.vue'
import WeekRange from './demos/week-range.vue'
import EnWeekRange from './demos/en-US/week-range.vue'
import QuarterRange from './demos/quarter-range.vue'
import EnQuarterRange from './demos/en-US/quarter-range.vue'
import GroupedRange from './demos/range-grouping.vue'
import EnGroupedRange from './demos/en-US/range-grouping.vue'

import DateTimeGrouping from './demos/datetime-grouping.vue'
import EnDateTimeGrouping from './demos/en-US/datetime-grouping.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="date-range">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic Usage' : '基本使用' }}</app-type>
    <EnBasicUsageDemo v-if="english" />
    <BasicUsageDemo v-else />
  </section>

  <section data-demo="date-time">
    <app-type>{{ english ? 'Date Time' : '日期时间' }}</app-type>
    <EnDateTimeDemo v-if="english" />
    <DateTimeDemo v-else />
  </section>

  <section data-demo="string-values"><ReviewRequestedDemo /></section>

  <section data-demo="month-range">
    <app-type>{{ english ? 'Month range' : '月份范围' }}</app-type>
    <EnMonthRange v-if="english" />
    <MonthRange v-else />
  </section>

  <section data-demo="year-range">
    <app-type>{{ english ? 'Year range' : '年份范围' }}</app-type>
    <EnYearRange v-if="english" />
    <YearRange v-else />
  </section>

  <section data-demo="quarter-range">
    <app-type>{{ english ? 'Quarter range' : '季度范围' }}</app-type>
    <EnQuarterRange v-if="english" />
    <QuarterRange v-else />
  </section>

  <section data-demo="week-range">
    <app-type>{{ english ? 'Week range' : '周范围' }}</app-type>
    <EnWeekRange v-if="english" />
    <WeekRange v-else />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="range-grouping-and-rules">
    <span lang="zh-CN">范围分组与规则</span>
    <span lang="en-US">Range grouping and rules</span>
  </h2>

  <section data-demo="datetime-grouping">
    <app-type>{{ english ? 'Date-time range grouping' : '日期时间范围分组' }}</app-type>
    <EnDateTimeGrouping v-if="english" />
    <DateTimeGrouping v-else />
  </section>

  <section data-demo="range-grouping">
    <app-type>{{ english ? 'Range grouping' : '范围分组' }}</app-type>
    <EnGroupedRange v-if="english" />
    <GroupedRange v-else />
  </section>

  <section data-demo="boundaries">
    <app-type>{{ english ? 'Bounds and endpoint rules' : '边界和端点禁用' }}</app-type>
    <EnContractDemo v-if="english" /><ContractDemo v-else />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-date-presentation">
    <span lang="zh-CN">外观与日期展示</span>
    <span lang="en-US">Appearance and date presentation</span>
  </h2>

  <section data-demo="appearance-lab">
    <app-type>{{ english ? 'Appearance combinations' : '外观组合' }}</app-type>
    <component :is="english ? OrganizedAppearanceLabEnglish : OrganizedAppearanceLab" />
  </section>

  <section data-demo="separator">
    <app-type>{{ english ? 'Custom Separator' : '自定义分隔符' }}</app-type>
    <EnSeparatorDemo v-if="english" />
    <SeparatorDemo v-else />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="value-model-and-text-input">
    <span lang="zh-CN">值模型与输入</span>
    <span lang="en-US">Value model and text input</span>
  </h2>

  <section data-demo="text-entry">
    <app-type>{{ english ? 'Text entry and panel selection' : '手输与面板选择' }}</app-type>
    <EnTextEntryDemo v-if="english" /><TextEntryDemo v-else />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="zoned-range">
    <app-type>{{ english ? 'Cross-month, DST and endpoint locks' : '跨月、夏令时与端点锁定' }}</app-type>
    <component :is="english ? NewDateScenariosEn : NewDateScenarios" />
  </section>

  <section data-demo="calendar-mode">
    <app-type>{{ english ? 'Calendar Mode' : '日历模式' }}</app-type>
    <EnCalendarModeDemo v-if="english" />
    <CalendarModeDemo v-else />
  </section>

  <section data-demo="type">
    <app-type>{{ english ? 'Type' : '选择类型' }}</app-type>
    <EnTypeDemo v-if="english" />
    <TypeDemo v-else />
  </section>

  <section data-demo="with-form-item">
    <app-type>{{ english ? 'With FormItem' : '搭配 FormItem' }}</app-type>
    <EnWithFormItemDemo v-if="english" />
    <WithFormItemDemo v-else />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="interaction-and-field-configuration">
    <span lang="zh-CN">交互与字段配置</span>
    <span lang="en-US">Interaction and field configuration</span>
  </h2>

  <section data-demo="state-lab">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">交互状态对比</span><span lang="en-US">Interaction state comparison</span>
    </h3>
    <OrganizedStateLab />
  </section>

  <section data-demo="rejected-close">
    <app-type>{{ english ? 'Rejected controlled close' : '受控关闭被拒绝' }}</app-type>
    <EnRejectedCloseDemo v-if="english" /><RejectedCloseDemo v-else />
  </section>

  <section data-demo="field-panel-tools">
    <app-type>{{ english ? 'Field viewport and shortcut events' : '字段视口与快捷项事件' }}</app-type>
    <EnFieldPanelToolsDemo v-if="english" /><FieldPanelToolsDemo v-else />
  </section>

  <section data-demo="entry-boundary">
    <app-type>{{ english ? 'Field and embedded panel' : '字段与嵌入式面板' }}</app-type>
    <EnEntryBoundaryDemo v-if="english" /><EntryBoundaryDemo v-else />
  </section>

  <section data-demo="passthrough-options">
    <app-type>透传配置边界</app-type
    ><component :is="english ? PassthroughOptionsDemoEnglish : PassthroughOptionsDemo" />
  </section>

  <section data-demo="open-trigger-target">
    <h3 class="app-type mobile-demo-case-heading">
      <span lang="zh-CN">复制与编辑</span><span lang="en-US">Copying and editing</span>
    </h3>
    <component :is="english ? GroupedOpenTriggerTargetDemoEnglish : GroupedOpenTriggerTargetDemo" />
  </section>

  <section data-demo="reference-clear">
    <app-type>{{ english ? 'Clear, review and confirm' : '清空、检查草稿与确认' }}</app-type>
    <component :is="english ? ReferenceClearDemoEnglish : ReferenceClearDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="daterangepicker">
    <span lang="zh-CN">DateRangePicker</span>
    <span lang="en-US">DateRangePicker</span>
  </h2>

  <section data-demo="picker-basic">
    <app-type>{{ english ? 'Basic Usage' : '基本使用' }}</app-type>
    <EnPickerBasicDemo v-if="english" />
    <PickerBasicDemo v-else />
  </section>

  <section data-demo="endpoint-lock">
    <app-type>{{ english ? 'Endpoint locks' : '端点锁定' }}</app-type>
    <EnEndpointLockDemo v-if="english" /><EndpointLockDemo v-else />
  </section>

  <section data-demo="responsive-panels">
    <app-type>{{ english ? 'responsive-panels' : '独立面板窄屏与组合布局' }}</app-type>
    <EnglishResponsivePanels v-if="english" />
    <OrganizedResponsivePanels v-else />
  </section>

  <section data-demo="picker-readonly">
    <app-type>{{ english ? 'Readonly' : '只读' }}</app-type>
    <EnPickerReadonlyDemo v-if="english" />
    <PickerReadonlyDemo v-else />
  </section>

  <section data-demo="picker-calendar">
    <app-type>{{ english ? 'Calendar Mode' : '日历模式' }}</app-type>
    <EnPickerCalendarDemo v-if="english" />
    <PickerCalendarDemo v-else />
  </section>

  <section data-demo="picker-date-time">
    <app-type>{{ english ? 'Date Time Range' : '日期时间范围' }}</app-type>
    <EnPickerDateTimeDemo v-if="english" />
    <PickerDateTimeDemo v-else />
  </section>

  <section data-demo="picker-type">
    <app-type>{{ english ? 'Year / Month Range' : '年 / 月范围' }}</app-type>
    <EnPickerTypeDemo v-if="english" />
    <PickerTypeDemo v-else />
  </section>
</template>
