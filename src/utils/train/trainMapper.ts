import { getCityIdBySlug } from '@/constants/cities'
import type { GetAvailableTrainsPayload, Train } from '@/services/train/train.type'
import {
  getDepartureMinutes,
  getTrainClassesBySellType,
  hasAvailableCapacity,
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

export type TrainTicketsView = {
  available: TrainTicket[]
  unavailable: TrainTicket[]
}

export function mapTrainTicketsView(
  trains: Train[],
  options: {
    goAfter12: string | boolean
    sort: TrainSortOption
  },
): TrainTicketsView {
  const tickets = mapTrainsToTickets(trains)
  const availableTickets: TrainTicket[] = []
  const unavailableTickets: TrainTicket[] = []

  for (const ticket of tickets) {
    if (hasAvailableCapacity(ticket.capacity)) {
      availableTickets.push(ticket)
    } else {
      unavailableTickets.push(ticket)
    }
  }

  const filteredAvailableTickets = filterTrainTicketsByGoAfter12(
    availableTickets,
    options.goAfter12,
  )

  return {
    available: sortTrainTickets(filteredAvailableTickets, options.sort),
    unavailable: unavailableTickets,
  }
}
