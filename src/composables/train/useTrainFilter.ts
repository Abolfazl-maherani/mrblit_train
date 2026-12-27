import { getCitySlugs, normalizeQuery } from "@/utils/url"
import {  reactive } from "vue"
import { useRoute, useRouter } from "vue-router"
export type TrainFilter = {
  origin: string
  destination: string
  date: string,
  goAfter12: string
}
export const useTrainFilter = ()=>{


    const router = useRouter()
    const route = useRoute()
    

    const filter = reactive<TrainFilter>({
      origin: "",
      destination: "",
      date:"",
      goAfter12:""
    })
    
    const syncStateFromRoute = ()=>{
        const {slug = ""} = route.params
        const [originRoute, destinationRoute] = getCitySlugs(slug as string)
        const query = route.query
        filter.origin = originRoute;
        filter.destination = destinationRoute
        
        filter.date = query.date as string || ""
        filter.goAfter12 = query.goAfter12 as string || ""
    }
    
   const updateRouteFromState = async()=>{
      const slug = `${filter.origin}-${filter.destination}`
      const query  = normalizeQuery({
        ...route.query,
        date: filter.date,
        goAfter12: filter.goAfter12
      }) 
    
       await router.replace({
            params:{slug},
            query
          })
   }

   syncStateFromRoute()

    return {filter, syncStateFromRoute, updateRouteFromState}
}