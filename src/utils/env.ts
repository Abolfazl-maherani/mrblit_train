export function getApiTrainBaseUrl(): string {
  return import.meta.env.VITE_API_TRAIN_BASE_URL || ''
}
