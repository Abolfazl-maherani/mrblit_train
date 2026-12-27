import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios'
import type { App, Plugin } from 'vue'
import { getApiTrainBaseUrl } from '@/utils/env'



function createAxiosInstance(baseURL: string = getApiTrainBaseUrl(), headers: Record<string, string> = {}): AxiosInstance {
  const axiosInstance = axios.create({
    baseURL,
    timeout: 15_000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...headers,
    },
  })
  axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token')
  
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  
    return config
  })
  
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => Promise.reject(error),
  )

  return axiosInstance
}

export const trainApiInstance = createAxiosInstance()

export const axiosPlugin: Plugin = {
  install(app: App) {
    // You can create other instances here like hotel instance, etc.


    app.provide('trainApiInstance', trainApiInstance)
    app.config.globalProperties.trainApiInstance = trainApiInstance
  },
}
