import type {  TrainPrice } from '@/services/train/train.type'

export function hasAvailableCapacity(capacity:number) {
  return capacity > 0
}

export function getTrainClassesBySellType(prices: TrainPrice[], sellType:number = 1) {
  return prices
    .filter(price => price.sellType === sellType)
    .flatMap(price => price.classes)
}

export function getDepartureMinutes(departureTime: string) {
  const isoMatch = departureTime.match(/T(\d{2}):(\d{2})/)
  if (isoMatch) {
    return Number(isoMatch[1]) * 60 + Number(isoMatch[2])
  }

  const timeMatch = departureTime.match(/^(\d{1,2}):(\d{2})/)
  if (timeMatch) {
    return Number(timeMatch[1]) * 60 + Number(timeMatch[2])
  }

  const date = new Date(departureTime)
  if (!Number.isNaN(date.getTime())) {
    return date.getHours() * 60 + date.getMinutes()
  }

  return null
}

export function isDepartureFromHour(departureTime: string, hour: number) {
  const minutes = getDepartureMinutes(departureTime)
  if (minutes === null) {
    return false
  }

  return minutes >= hour * 60
}
