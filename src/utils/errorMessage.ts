import axios from 'axios'
const DEFAULT_ERROR_MESSAGE = 'خطایی رخ داد. لطفاً دوباره تلاش کنید'
export function getErrorMessage(error: unknown, fallback = DEFAULT_ERROR_MESSAGE): string {
  if (!axios.isAxiosError(error)) {
    return fallback
  }
  const status = error.response?.status
  if (status === undefined) {
    return fallback
  }

  if (status >= 500) {
    return 'خطای سرور رخ داد. لطفاً کمی بعد دوباره تلاش کنید'
  }
  
  if (status >= 400) {
    return 'درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید'
  }

  return fallback
}
