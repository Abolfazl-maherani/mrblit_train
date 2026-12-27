<script setup lang="ts">
import CardBox from '@/components/common/CardBox.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import TrainFilterForm from '@/components/pages/train-tickets/TrainFilterForm.vue';
import TrainSearchForm from '@/components/pages/train-tickets/TrainSearchForm.vue';
import TrainSortForm from '@/components/pages/train-tickets/TrainSortForm.vue';
import TrainTicketCard from '@/components/pages/train-tickets/TrainTicketCard.vue';
import { useLoading } from '@/composables/useLoading';
import { useTrainFilter, type TrainFilter } from '@/composables/train/useTrainFilter';
import { toast } from '@/plugins/toast';
import { getAvailableTrains } from '@/services/train/train.service';
import type { Train } from '@/services/train/train.type';
import { mapTrainSearchToAvailableTrainsPayload, mapTrainTicketsView } from '@/utils/train/trainMapper';
import { getErrorMessage } from '@/utils/errorMessage';
import { TrainFront } from '@lucide/vue';
import { computed, onUnmounted, shallowRef } from 'vue';
import { useTrainSort, type TrainSortOption } from '@/composables/train/useTrainSort';



const { filter, updateRouteFromState: updateFilterRouteFromState } = useTrainFilter()
const { currentSort, sortBy, updateRouteFromState: updateSortRouteFromState } = useTrainSort()
const changeSortHandler = async (sort: TrainSortOption) => {
  sortBy(sort)
  await updateSortRouteFromState()
}
const searchHandler = async () => {
  await updateFilterRouteFromState()
  fetchAvailableTrains()
}
const changeFilterHandler = async (filterPayload: Pick<TrainFilter, 'goAfter12'>) => {
  Object.assign(filter, filterPayload)
  await updateFilterRouteFromState()
}


const canFetchTrains = computed(() => {
  return filter.origin && filter.destination && filter.date
})
const trains = shallowRef<Train[]>([])
const trainVisibles = computed(() => {
  return mapTrainTicketsView(trains.value, {
    goAfter12: filter.goAfter12,
    sort: currentSort.value,
  })
})
const hasTrain = computed(() => trainVisibles.value.length > 0
)


const { isLoading, enableLoading, disableLoading } = useLoading()
let abortController: AbortController | null = null
let latestRequestId = 0

function fetchAvailableTrains() {
  const payload = mapTrainSearchToAvailableTrainsPayload(filter)
  if (!payload) return

  abortController?.abort?.()
  abortController = new AbortController()
  const { signal } = abortController
  const requestId = ++latestRequestId

  enableLoading()
  getAvailableTrains(payload, { signal })
    .then(({ data: { trains: trainsResponse } }) => {
      if (requestId !== latestRequestId) return

      trains.value = trainsResponse

    }).catch((err) => {
      if (requestId !== latestRequestId) return
      trains.value = []
      toast.error(getErrorMessage(err, 'دریافت لیست قطارها با خطا مواجه شد. لطفاً دوباره تلاش کنید'))
    }).finally(() => {
      if (requestId !== latestRequestId) return
      disableLoading()
    })
}

onUnmounted(() => {
  latestRequestId += 1
  abortController?.abort()
})
if (canFetchTrains.value)
  fetchAvailableTrains()
</script>
<template>
  <div>
    <section>
      <div class="container px-4">
        <div class="flex items-center gap-3">
          <RouterLink
            to="/train-tickets"
            active-class="bg-secondary text-white"
            class="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-lg bg-base-100 text-primary shadow-md"
          >
            <TrainFront class="size-7" />
            قطار
          </RouterLink>
        </div>

        <CardBox class="mt-4">
          <TrainSearchForm
            v-model:origin="filter.origin"
            v-model:destination="filter.destination"
            v-model:date="filter.date"
            @submit="searchHandler"
          />
        </CardBox>
      </div>
    </section>
    <section class="py-8">
      <div class="container grid grid-cols-1 gap-4 px-4 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div class="flex flex-col gap-4">
          <TrainSortForm
            :sort="currentSort"
            :is-loading="isLoading"
            @change-sort="changeSortHandler"
          />

          <TrainFilterForm
            :filter="filter"
            :is-loading="isLoading"
            @change-filter="changeFilterHandler"
          />
        </div>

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
              v-for="(ticket) in trainVisibles"
              :key="ticket.id"
              :provider-name="ticket.providerName"
              :wagon-name="ticket.wagonName"
              :price="ticket.price"
              :from-location="ticket.fromLocation"
              :to-location="ticket.toLocation"
              :capacity="ticket.capacity"
              :departure-time="ticket.departureTime"
            />
          </template>

          <EmptyState
            v-else
            title="هیچ قطاری یافت نشد"
            message="اطلاعات جستجو را بررسی کنید"
          />
        </div>
      </div>
    </section>
  </div>
</template>
