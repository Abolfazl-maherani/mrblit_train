<script setup lang="ts">
import BaseFormCheckBox from '@/components/base/BaseFormCheckBox.vue'
import CardBox from '@/components/common/CardBox.vue'
import type { TrainSortOption } from '@/composables/train/useTrainSort';
import { ref, watch } from 'vue';

type Props = {
  isLoading?: boolean,
  sort: TrainSortOption
}
const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
})

const emit = defineEmits<{
  (e: 'change-sort', value: TrainSortOption): void
}>()


const defaultSort = props.sort || 'asc-departure-time'
const sort = ref<TrainSortOption>(defaultSort)


watch(sort, (newVal: TrainSortOption) => {
  emit('change-sort', newVal)
})

</script>

<template>
  <CardBox
    v-if="isLoading"
    class="animate-pulse"
  >
    <div class="skeleton h-4 w-28" />
    <div class="mt-4">
      <div class="skeleton h-12 w-full rounded-lg" />
    </div>
  </CardBox>

  <CardBox v-else>
    <h2 class="text-lg font-bold text-base-content">
      مرتب‌سازی
    </h2>

    <div class="mt-4">
      <BaseFormCheckBox
        v-model="sort"
        true-value="asc-price"
        false-value="asc-departure-time"
        label="مرتب‌سازی صعودی بر اساس قیمت"
      />
    </div>
  </CardBox>
</template>
