<script setup lang="ts">
import EmptyState from '@/components/common/EmptyState.vue'
import TrainTicketCard from '@/components/pages/train-tickets/TrainTicketCard.vue'
import type { TrainTicketsView } from '@/utils/train/trainMapper'
import { computed } from 'vue'

type Props = {
  trains: TrainTicketsView
  isLoading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false,
})

const hasTrain = computed(() => {
  return props.trains.available.length > 0 || props.trains.unavailable.length > 0
})
</script>

<template>
  <div class="flex min-w-0 flex-col gap-4">
    <template v-if="isLoading">
      <TrainTicketCard
        v-for="index in 3"
        :key="`skeleton-${index}`"
        provider-name=""
        wagon-name=""
        :price="0"
        from-location=""
        to-location=""
        :capacity="0"
        is-loading
      />
    </template>

    <template v-else-if="hasTrain">
      <TrainTicketCard
        v-for="(ticket, index) in trains.available"
        :key="`available-${ticket.id}-${ticket.wagonName}-${index}`"
        :provider-name="ticket.providerName"
        :wagon-name="ticket.wagonName"
        :price="ticket.price"
        :from-location="ticket.fromLocation"
        :to-location="ticket.toLocation"
        :capacity="ticket.capacity"
        :departure-time="ticket.departureTime"
      />
      <template v-if="trains.unavailable.length">
        <h3 class="font-bold text-xl">
          تکمیل ظرفیت
        </h3>
        <TrainTicketCard
          v-for="(ticket, index) in trains.unavailable"
          :key="`unavailable-${ticket.id}-${ticket.wagonName}-${index}`"
          :provider-name="ticket.providerName"
          :wagon-name="ticket.wagonName"
          :price="ticket.price"
          :from-location="ticket.fromLocation"
          :to-location="ticket.toLocation"
          :capacity="ticket.capacity"
          :departure-time="ticket.departureTime"
        />
      </template>
    </template>

    <EmptyState
      v-else
      title="هیچ قطاری یافت نشد"
      message="اطلاعات جستجو را بررسی کنید"
    />
  </div>
</template>
