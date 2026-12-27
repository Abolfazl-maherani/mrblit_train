<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import CardBox from '@/components/common/CardBox.vue'
import { formatPriceToToman, formattedTime } from '@/utils/basic';
import { hasAvailableCapacity } from '@/utils/train/trainRuls';
import { TrainFront } from '@lucide/vue'
import { computed } from 'vue'

type Props = {
  providerName: string
  wagonName: string
  price: number
  fromLocation: string
  toLocation: string
  capacity: number
  isLoading?: boolean
  departureTime?: string
}

const props = withDefaults(defineProps<Props>(), {
  departureTime: '',
  isLoading:false
})

const emit = defineEmits<{
  select: []
}>()

const isAvailable = computed(() => hasAvailableCapacity(props.capacity))


const formattedDepartureTime = computed(() => {
  return formattedTime(props.departureTime)
})

const capacityLabel = computed(() => {
  if (!isAvailable.value) {
    return 'تکمیل ظرفیت'
  }

  return `${props.capacity} صندلی`
})
</script>

<template>
  <CardBox
    v-if="isLoading"
    class="min-w-0 animate-pulse"
  >
    <div class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <div class="flex items-center gap-3">
        <div class="skeleton h-12 w-12 rounded-lg" />
        <div class="flex flex-col gap-2">
          <div class="skeleton h-4 w-24" />
          <div class="skeleton h-3 w-40" />
        </div>
      </div>
      <div class="flex items-center gap-6">
        <div class="skeleton h-6 w-16" />
        <div class="skeleton h-4 w-20" />
        <div class="skeleton h-6 w-16" />
      </div>
      <div class="flex flex-col items-end gap-2">
        <div class="skeleton h-5 w-28" />
        <div class="skeleton h-10 w-32" />
      </div>
    </div>
  </CardBox>

  <CardBox
    v-else
    class="min-w-0 transition-shadow hover:shadow-lg"
    :class="{ 'opacity-70': !isAvailable }"
  >
    <div class="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
      <div class="flex min-w-0 items-start gap-3 xl:w-64">
        <div class="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <TrainFront class="size-6" />
        </div>
        <div class="min-w-0">
          <p class="font-bold text-base-content">
            {{ providerName }}
          </p>
          <p class="mt-1 truncate text-sm text-base-content/70">
            {{ wagonName }}
          </p>
        </div>
      </div>

      <div class="flex grow items-center justify-between gap-3 xl:justify-center xl:gap-8">
        <div class="text-center">
          <p
            v-if="formattedDepartureTime"
            class="text-2xl font-bold text-base-content"
          >
            {{ formattedDepartureTime }}
          </p>
          <p class="text-sm text-base-content/70">
            {{ fromLocation }}
          </p>
        </div>

        <div class="flex grow max-w-40 items-center gap-2 text-base-content/40">
          <span class="h-px grow bg-base-300" />
          <TrainFront class="size-4 shrink-0" />
          <span class="h-px grow bg-base-300" />
        </div>

        <div class="text-center">
          <p class="text-sm text-base-content/70">
            {{ toLocation }}
          </p>
        </div>
      </div>

      <div class="flex items-center justify-between gap-4 xl:w-56 xl:flex-col xl:items-end">
        <div class="xl:text-left">
          <p
            class="text-sm"
            :class="isAvailable ? 'text-success' : 'text-error'"
          >
            {{ capacityLabel }}
          </p>
          <p
            v-if="isAvailable"
            class="mt-1 text-xl font-bold text-primary"
          >
            {{ formatPriceToToman(price) }}
            <span class="text-sm font-normal text-base-content/70">تومان</span>
          </p>
        </div>

        <BaseButton
          class="btn-primary min-w-32"
          :disabled="!isAvailable"
          @click="emit('select')"
        >
          {{ isAvailable ? 'رزرو آنلاین' : 'تکمیل ظرفیت' }}
        </BaseButton>
      </div>
    </div>
  </CardBox>
</template>
