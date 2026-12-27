<script setup lang="ts">
import DatePicker from 'vue3-persian-datetime-picker'
import { computed, nextTick, onMounted, ref, useId, watch } from 'vue'

type ModelValue = string | null | undefined

interface Props {
  placeholder?: string
  disablePast?: boolean
}

interface DatePickerInstance {
  displayValue?: string
}

const modelValue = defineModel<ModelValue>('modelValue')
const props = withDefaults(defineProps<Props>(), {
  placeholder: 'انتخاب تاریخ',
  disablePast: false,
})

const inputId = `base-form-datepicker-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
const datePickerRef = ref<DatePickerInstance | null>(null)

const minDate = computed(() => {
  if (!props.disablePast) {
    return undefined
  }

  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
})

const syncCustomInputValue = async () => {
  await nextTick()

  const input = document.getElementById(inputId)
  if (!(input instanceof HTMLInputElement)) {
    return
  }

  if (!modelValue.value) {
    input.value = ''
    return
  }

  input.value = datePickerRef.value?.displayValue ?? ''
}

onMounted(() => {
  void syncCustomInputValue()
})

watch(modelValue, () => {
  void syncCustomInputValue()
})
</script>

<template>
  <div class="w-full">
    <label class="input flex w-full items-center gap-2 bg-base-200">
      <slot name="prepend" />
      <input
        :id="inputId"
        readonly
        type="text"
        :placeholder="placeholder"
        class="grow cursor-pointer"
      >
      <slot name="append" />
    </label>
    <DatePicker
      ref="datePickerRef"
      v-model="modelValue"
      :custom-input="`#${inputId}`"
      format="YYYY-MM-DD"
      display-format="jYYYY/jMM/jDD"
      locale="fa"
      color="#0F84FA"
      :auto-submit="true"
      :convert-numbers="true"
      :min="minDate"
    />
  </div>
</template>
