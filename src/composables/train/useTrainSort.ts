import type { TrainSortOption } from "@/utils/train/trainMapper"
import { ref } from "vue"
import { useRoute, useRouter } from "vue-router"

export type { TrainSortOption }
export const useTrainSort = () => {
    const router = useRouter()
    const route = useRoute()
    const defaultSort = route.query.sort as TrainSortOption || 'asc-departure-time'
    const currentSort = ref<TrainSortOption>(defaultSort)
    const sortBy = (sortOption: TrainSortOption) => {
        currentSort.value = sortOption
    }

    const updateRouteFromState = async()=>{
        await router.replace({
            query: {
                ...route.query,
                sort: currentSort.value
            }
        })
    }
    return {
        currentSort,
        sortBy,
        updateRouteFromState,
    }
}
