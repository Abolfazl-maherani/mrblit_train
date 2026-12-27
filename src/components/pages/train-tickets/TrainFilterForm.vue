<script setup lang="ts">
import BaseFormCheckBox from '@/components/base/BaseFormCheckBox.vue'
import CardBox from '@/components/common/CardBox.vue'
import type { TrainFilter } from '@/composables/train/useTrainFilter';
import { reactive, watch } from 'vue';
type Filter = Pick<TrainFilter, 'goAfter12'>
type Props = {
  isLoading?: boolean
  filter: Filter
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
});
const emit = defineEmits<{
  (e: 'change-filter', value: Filter): void
}>()

const filterState = reactive<Filter>({
  goAfter12: ""
})
Object.assign(filterState, props.filter)



watch(()=>filterState, (newVal: Filter) => {
  emit('change-filter', newVal)
}, {deep: true})
</script>

<template>
  <CardBox
    v-if="isLoading"
    class="animate-pulse"
  >
    <div class="skeleton h-4 w-20" />
    <div class="mt-4">
      <div class="skeleton h-12 w-full rounded-lg" />
    </div>
  </CardBox>

  <CardBox v-else>
    <h2 class="text-lg font-bold text-base-content">
      فیلتر
    </h2>

    <div class="mt-4">
      <BaseFormCheckBox
        v-model="filterState.goAfter12"
        :true-value="true"
        :false-value="false"
        label="حرکت از ساعت ۱۲ به بعد"
      />
    </div>
  </CardBox>
</template>
