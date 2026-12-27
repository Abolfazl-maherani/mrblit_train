<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue';
import BaseForm from '@/components/base/BaseForm.vue';
import BaseFormDatePicker from '@/components/base/BaseFormDatePicker.vue';
import BaseFormSelectBox from '@/components/base/BaseFormSelectBox.vue';
import type { TrainFilter } from '@/composables/train/useTrainFilter';
import { CITIES } from '@/constants/cities';
import { toast } from '@/plugins/toast';
import { hasRequiredSearchFields, hasSameOriginAndDestination } from '@/utils/train/trainValidation';
import { Calendar, Pin } from '@lucide/vue';
import { computed, ref } from 'vue';

type Search = Pick<TrainFilter, 'origin' | 'destination' | 'date'>

const origin = defineModel<string>('origin')
const destination = defineModel<string>('destination')
const date = defineModel<string>('date')

const emit = defineEmits<{
  (e: 'submit', value: Search): void
}>()

const originSearch = ref('')
const destinationSearch = ref('')

const filterCities = (query: string) => {
  const normalizedQuery = query.trim()
  if (!normalizedQuery) {
    return CITIES
  }

  return CITIES.filter((city) => city.label.includes(normalizedQuery))
}

const originCities = computed(() => filterCities(originSearch.value))
const destinationCities = computed(() => filterCities(destinationSearch.value))

const validate = () => {
  const requiredResult = hasRequiredSearchFields(origin.value, destination.value, date.value)
  if (requiredResult !== true) {
    toast.error(requiredResult)
    return false
  }

  const sameCityResult = hasSameOriginAndDestination(origin.value, destination.value)
  if (sameCityResult !== true) {
    toast.error(sameCityResult)
    return false
  }

  return true
}

const submitHandler = () => {
  if (!validate()) {
    return
  }

  emit('submit', {
    origin: origin.value ?? '',
    destination: destination.value ?? '',
    date: date.value ?? '',
  })
}

</script>
<template>
  <BaseForm
    class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_auto]"
    @submit="submitHandler"
  >
    <BaseFormSelectBox
      v-model="origin"
      key-value="slug"
      :options="originCities"
      class="min-w-0 w-full"
      has-searchable
      placeholder="انتخاب مبدا"
      @search-input="originSearch = $event"
    >
      <template #prepend>
        <Pin
          size="16"
          class="text-base-content/70"
        />
      </template>
    </BaseFormSelectBox>
    <BaseFormSelectBox
      v-model="destination"
      key-value="slug"
      class="min-w-0 w-full"
      placeholder="انتخاب مقصد"
      :options="destinationCities"
      has-searchable
      @search-input="destinationSearch = $event"
    />
    <BaseFormDatePicker
      v-model="date"
      class="min-w-0 w-full"
      placeholder="تاریخ رفت"
      disable-past
    >
      <template #prepend>
        <Calendar
          size="16"
          class="text-base-content/70"
        />
      </template>
    </BaseFormDatePicker>
    <BaseButton
      type="submit"
      class="btn-primary w-full xl:px-10"
    >
      جستجو
    </BaseButton>
  </BaseForm>
</template>