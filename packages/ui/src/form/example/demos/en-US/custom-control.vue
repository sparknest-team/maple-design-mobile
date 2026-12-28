<script setup>
import { reactive, ref, computed, defineComponent, h } from 'vue'
import { Button, Form, useFormErrorDescription } from '@maple-design/ui-vue'
import { IconCheckboxMarkedCircleFill, IconCloseCircleFill } from '@maple-design/icons-vue'

const MpCustomFormComponent = defineComponent({
  props: {
    modelValue: Boolean,
    disabled: { type: Boolean, default: undefined },
    readonly: { type: Boolean, default: undefined },
  },
  emits: ['update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    const { describe } = useFormErrorDescription()
    const { mergedDisabled, mergedReadonly, mergedStatus, eventHandlers } = Form.useFormItem({
      disabled: computed(() => props.disabled),
      readonly: computed(() => props.readonly),
    })
    function toggle(event) {
      if (mergedDisabled.value || mergedReadonly.value) {
        return
      }
      emit('update:modelValue', !props.modelValue)
      eventHandlers.value.onChange?.(event)
    }
    return () =>
      h(
        'div',
        {
          class: [
            'mp-custom-form-component',
            {
              'mp-custom-form-component--disabled': mergedDisabled.value || mergedReadonly.value,
              'mp-custom-form-component--status-danger': mergedStatus.value === 'danger',
            },
          ],
        },
        [
          h(
            Button,
            {
              htmlType: 'button',
              role: 'checkbox',
              class: 'mp-custom-form-component__container',
              'aria-checked': props.modelValue,
              'aria-readonly': mergedReadonly.value,
              'aria-invalid': mergedStatus.value === 'danger' ? true : undefined,
              'aria-describedby': describe(attrs['aria-describedby']),
              disabled: mergedDisabled.value,
              onClick: toggle,
              onFocus: eventHandlers.value.onFocus,
              onBlur: eventHandlers.value.onBlur,
            },
            () => [
              h(props.modelValue ? IconCheckboxMarkedCircleFill : IconCloseCircleFill, {
                class: 'mp-custom-form-component__icon',
              }),
              slots.default?.(),
            ],
          ),
        ],
      )
  },
})

const formData = reactive({ confirmed: false })
const form = ref(null)
const disabled = ref(false)
const readonly = ref(false)
</script>

<template>
  <mp-space>
    <mp-checkbox v-model="disabled" edit-mode="direct">Disable form</mp-checkbox>
    <mp-checkbox v-model="readonly" edit-mode="direct">Readonly field</mp-checkbox>
  </mp-space>
  <mp-form ref="form" edit-mode="direct" :model="formData" :disabled="disabled">
    <mp-form-item
      field="confirmed"
      :readonly="readonly"
      label="Confirmation"
      help="The custom control participates in validation through useFormItem"
      :rules="[(value) => !!value || 'Please confirm']"
    >
      <mp-custom-form-component v-model="formData.confirmed">Click to toggle</mp-custom-form-component>
    </mp-form-item>
  </mp-form>
  <mp-space>
    <mp-button @click="form?.validate()">Validate</mp-button>
    <mp-button @click="form?.resetFields()">Reset</mp-button>
  </mp-space>
  <p role="status">Confirmed: {{ formData.confirmed }}</p>
</template>

<style scoped lang="less">
.mp-custom-form-component {
  cursor: pointer;

  &__container {
    display: flex;
    align-items: center;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: inherit;

    &:focus-visible {
      outline: 2px solid var(--mp-sys-color-action-primary);
      outline-offset: 3px;
    }
  }

  &__icon {
    margin-right: 6px;
    font-size: 24px;
  }

  &--disabled {
    color: var(--mp-sys-color-content-disabled);
    cursor: not-allowed;
  }

  &--status-danger {
    color: var(--mp-sys-color-status-danger);
  }
}
</style>
