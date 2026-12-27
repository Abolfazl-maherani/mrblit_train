<script setup lang="ts">
type ValueType = string | boolean | number
type Props = {
  label?: string
  disabled?: boolean
  trueValue?: ValueType
  falseValue?: ValueType
}


const modelValue = defineModel<ValueType>({ default: false })

withDefaults(defineProps<Props>(), {
  label: '',
  disabled: false,
  trueValue:true,
  falseValue:false
})
</script>

<template>
  <label class="flex cursor-pointer items-center gap-3 rounded-lg bg-base-200 px-4 py-3">
    <input
      v-model="modelValue"
      type="checkbox"
      class="checkbox checkbox-primary"
      :true-value="trueValue"
      :false-value="falseValue"
      :disabled="disabled"
    >
    <slot>
      <span class="select-none">{{ label }}</span>
    </slot>
  </label>
</template>
