<script setup>
import { AppType, onThemeChange } from '@maple-design/cli-vue/client'
import { demoEnglish as english } from '@maple-design/cli-vue/demo-language'
import OrganizedAppearanceLab from './demos/appearance-lab.vue'
import OrganizedAppearanceLabEnglish from './demos/appearance-lab.en-US.vue'
import PickerFieldsDemo from '../../time/example/demos/time-fields.vue'
import BasicUsageDemo from './demos/basic-usage.vue'
import BasicUsageDemoEnglish from './demos/basic-usage.en-US.vue'
import BoundsDemo from './demos/bounds.vue'
import DefaultStateDemo from './demos/default-state.vue'
import EnBoundsDemo from './demos/en-US/bounds.vue'
import EnDefaultStateDemo from './demos/en-US/default-state.vue'
import EnFieldAppearanceDemo from './demos/en-US/field-appearance.vue'
import ContentFormatComparisonEn from './demos/en-US/format-comparison.vue'
import EnFormatModelDemo from './demos/en-US/format-model.vue'
import NextDayDemoEn from './demos/en-US/next-day.vue'
import EnPanelBehaviorDemo from './demos/en-US/panel-behavior.vue'
import PickerSecondsDemoEn from './demos/en-US/picker-seconds.vue'
import EnSelectionEventsDemo from './demos/en-US/selection-events.vue'
import EnStepDemo from './demos/en-US/step.vue'
import EnTextEntryDemo from './demos/en-US/text-entry.vue'
import EnWheelLimitsDemo from './demos/en-US/wheel-limits.vue'
import FieldAppearanceDemo from './demos/field-appearance.vue'
import ContentFormatComparison from './demos/format-comparison.vue'
import FormatModelDemo from './demos/format-model.vue'
import NextDayDemo from './demos/next-day.vue'
import GroupedOpenTriggerTargetDemo from './demos/open-trigger-target.vue'
import GroupedOpenTriggerTargetDemoEnglish from './demos/open-trigger-target.en-US.vue'
import PanelBehaviorDemo from './demos/panel-behavior.vue'
import PickerSecondsDemo from './demos/picker-seconds.vue'
import SelectionEventsDemo from './demos/selection-events.vue'
import SeparatorDemo from './demos/separator.vue'
import SeparatorDemoEnglish from './demos/separator.en-US.vue'
import OrganizedStateLab from './demos/state-lab.vue'
import StepDemo from './demos/step.vue'
import TextEntryDemo from './demos/text-entry.vue'
import WheelLimitsDemo from './demos/wheel-limits.vue'
import WithFormItemDemo from './demos/with-form-item.vue'
import WithFormItemDemoEnglish from './demos/with-form-item.en-US.vue'

import GroupedRange from './demos/range-grouping.vue'
import EnGroupedRange from './demos/en-US/range-grouping.vue'

onThemeChange()
</script>

<template>
  <h2 class="mobile-demo-group-heading" data-demo-group="basic-examples" data-demo-component="time-range">
    <span lang="zh-CN">基础示例</span>
    <span lang="en-US">Basic examples</span>
  </h2>

  <section data-demo="basic-usage">
    <app-type>{{ english ? 'Basic Usage' : '基本使用' }}</app-type>
    <component :is="english ? BasicUsageDemoEnglish : BasicUsageDemo" />
  </section>

  <section data-demo="range-grouping">
    <app-type>{{ english ? 'Range grouping' : '范围分组' }}</app-type>
    <EnGroupedRange v-if="english" />
    <GroupedRange v-else />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="appearance-and-presentation">
    <span lang="zh-CN">外观与展示</span>
    <span lang="en-US">Appearance and presentation</span>
  </h2>

  <section data-demo="appearance-lab">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">外观配置对比</span><span lang="en-US">Appearance configuration comparison</span>
    </h3>
    <component :is="english ? OrganizedAppearanceLabEnglish : OrganizedAppearanceLab" />
  </section>

  <section data-demo="field-appearance">
    <app-type>{{ english ? 'Field appearance and nested options' : '字段外壳与配置边界' }}</app-type>
    <EnFieldAppearanceDemo v-if="english" />
    <FieldAppearanceDemo v-else />
  </section>

  <section data-demo="format-comparison">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">范围格式与十二小时制</span><span lang="en-US">Range formats and 12-hour clocks</span>
    </h3>
    <component :is="english ? ContentFormatComparisonEn : ContentFormatComparison" />
  </section>

  <section data-demo="time-fields">
    <app-type>{{ english ? 'Visible wheel fields' : '滚轮可见字段' }}</app-type>
    <PickerFieldsDemo range />
  </section>

  <section data-demo="separator">
    <app-type>{{ english ? 'separator' : '自定义分隔符' }}</app-type>
    <component :is="english ? SeparatorDemoEnglish : SeparatorDemo" />
  </section>

  <section data-demo="next-day">
    <app-type>{{ english ? 'next day' : '次日标记' }}</app-type>
    <component :is="english ? NextDayDemoEn : NextDayDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="value-model-and-selection-rules">
    <span lang="zh-CN">值模型与选择规则</span>
    <span lang="en-US">Value model and selection rules</span>
  </h2>

  <section data-demo="format-model">
    <app-type>{{ english ? 'Model types and literals' : '模型类型与固定文字' }}</app-type>
    <EnFormatModelDemo v-if="english" />
    <FormatModelDemo v-else />
  </section>

  <section data-demo="step">
    <app-type>{{ english ? 'Hour/minute/second steps' : '时分秒步长' }}</app-type>
    <EnStepDemo v-if="english" />
    <StepDemo v-else />
  </section>

  <section data-demo="bounds">
    <app-type>{{ english ? 'Time bounds' : '时间上下限' }}</app-type>
    <EnBoundsDemo v-if="english" />
    <BoundsDemo v-else />
  </section>

  <section data-demo="wheel-limits">
    <app-type>{{ english ? 'Wheel constraints' : '滚轮约束与动态禁用' }}</app-type>
    <EnWheelLimitsDemo v-if="english" />
    <WheelLimitsDemo v-else />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="content-and-presentation">
    <span lang="zh-CN">内容与展示</span>
    <span lang="en-US">Content and presentation</span>
  </h2>

  <section data-demo="with-form-item">
    <app-type>{{ english ? 'With FormItem' : '搭配 FormItem' }}</app-type>
    <component :is="english ? WithFormItemDemoEnglish : WithFormItemDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="input-and-state-control">
    <span lang="zh-CN">输入与状态控制</span>
    <span lang="en-US">Input and state control</span>
  </h2>

  <section data-demo="state-lab">
    <h3 class="mobile-demo-case-heading">
      <span lang="zh-CN">交互状态对比</span><span lang="en-US">Interaction state comparison</span>
    </h3>
    <OrganizedStateLab />
  </section>

  <section data-demo="text-entry">
    <app-type>{{ english ? 'Text entry' : '手输与面板选择' }}</app-type>
    <EnTextEntryDemo v-if="english" />
    <TextEntryDemo v-else />
  </section>

  <section data-demo="default-state">
    <app-type>{{ english ? 'Default and controlled values' : '默认值与受控值' }}</app-type>
    <EnDefaultStateDemo v-if="english" />
    <DefaultStateDemo v-else />
  </section>

  <section data-demo="selection-events">
    <app-type>{{ english ? 'Selection and commit' : '选择与提交' }}</app-type>
    <EnSelectionEventsDemo v-if="english" />
    <SelectionEventsDemo v-else />
  </section>

  <section data-demo="open-trigger-target">
    <h3 class="app-type mobile-demo-case-heading">
      <span lang="zh-CN">复制与编辑</span><span lang="en-US">Copying and editing</span>
    </h3>
    <component :is="english ? GroupedOpenTriggerTargetDemoEnglish : GroupedOpenTriggerTargetDemo" />
  </section>

  <h2 class="mobile-demo-group-heading" data-demo-group="timerangepicker">
    <span lang="zh-CN">TimeRangePicker</span>
    <span lang="en-US">TimeRangePicker</span>
  </h2>

  <section data-demo="panel-behavior">
    <app-type>{{ english ? 'Panel confirmation and disabled options' : '纯面板确认与禁用选项' }}</app-type>
    <EnPanelBehaviorDemo v-if="english" />
    <PanelBehaviorDemo v-else />
  </section>

  <section data-demo="picker-seconds">
    <app-type>{{ english ? 'picker seconds' : '列滚轮含秒' }}</app-type>
    <component :is="english ? PickerSecondsDemoEn : PickerSecondsDemo" />
  </section>
</template>
