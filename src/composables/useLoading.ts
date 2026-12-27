import { ref } from "vue";

export const useLoading = ()=>{
    const isLoading = ref(false);
    const enableLoading = ()=>{
        isLoading.value = true
    }
    const disableLoading = ()=>{
        isLoading.value = false
    }
    return {
        isLoading,
        enableLoading,
        disableLoading
    }
}