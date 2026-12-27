export const hasRequiredSearchFields = (origin?: string, destination?: string, date?: string) => {
  return Boolean(origin && destination && date) || 'لطفاً همه فیلدها را پر کنید'
}

export const hasSameOriginAndDestination = (origin?: string, destination?: string) => {
  return origin !== destination || 'مبدا و مقصد نباید یکسان باشند'
}
