import { getCityIdBySlug } from '@/constants/cities'
import type { GetAvailableTrainsPayload, Train } from '@/services/train/train.type'
import {
  getDepartureMinutes,
  getTrainClassesBySellType,
  isDepartureFromHour,
} from '@/utils/train/trainRuls'

export type TrainSortOption = 'asc-price' | 'asc-departure-time'

export type TrainTicket = {
  providerName: string
  wagonName: string
  price: number
  fromLocation: string
  toLocation: string
  capacity: number
  departureTime: string
  id:number
}

export type TrainSearchPayloadInput = {
  origin: string
  destination: string
  date: string
}

const AFTER_12_HOUR = 12

export function isGoAfter12Enabled(goAfter12: string | boolean) {
  return goAfter12 === true || goAfter12 === 'true'
}

export function mapTrainToTickets(train: Train): TrainTicket[] {
  return getTrainClassesBySellType(train.prices).map((trainClass) => ({
    providerName: train.providerName,
    wagonName: trainClass.wagonName,
    id: train.id,
    price: trainClass.price,
    fromLocation: train.fromName,
    toLocation: train.toName,
    capacity: trainClass.capacity,
    departureTime: trainClass.departureTime || train.departureTime,
  }))
}

export function mapTrainsToTickets(trains: Train[]): TrainTicket[] {
  return trains.flatMap(mapTrainToTickets)
}

export function mapTrainSearchToAvailableTrainsPayload(
  search: TrainSearchPayloadInput,
): GetAvailableTrainsPayload | null {
  const from = getCityIdBySlug(search.origin)
  const to = getCityIdBySlug(search.destination)

  if (!from || !to) {
    return null
  }

  return {
    from,
    to,
    date: search.date,
    disableCache: true,
  }
}

export function filterTrainTicketsByGoAfter12(
  tickets: TrainTicket[],
  goAfter12: string | boolean,
) {
  if (!isGoAfter12Enabled(goAfter12)) {
    return tickets
  }

  return tickets.filter((ticket) => isDepartureFromHour(ticket.departureTime, AFTER_12_HOUR))
}

export function sortTrainTickets(tickets: TrainTicket[], sort: TrainSortOption) {
  const sortedTickets = [...tickets]

  if (sort === 'asc-price') {
    return sortedTickets.sort((firstTicket, secondTicket) => firstTicket.price - secondTicket.price)
  }

  return sortedTickets.sort((firstTicket, secondTicket) => {
    const firstMinutes = getDepartureMinutes(firstTicket.departureTime) ?? Number.POSITIVE_INFINITY
    const secondMinutes = getDepartureMinutes(secondTicket.departureTime) ?? Number.POSITIVE_INFINITY
    return firstMinutes - secondMinutes
  })
}

export function mapTrainTicketsView(
  trains: Train[],
  options: {
    goAfter12: string | boolean
    sort: TrainSortOption
  },
) {
  const tickets = mapTrainsToTickets(trains)
  const filteredTickets = filterTrainTicketsByGoAfter12(tickets, options.goAfter12)
  return sortTrainTickets(filteredTickets, options.sort)
}
