export interface Train {
  providerName: string
  fromName: string
  toName: string
  departureTime: string
  id:number
  prices: TrainPrice[]
}
 
export interface TrainPrice {
  sellType: number
  classes: TrainClass[]
}

export interface TrainClass {
  sellType?: number
  capacity: number
  wagonName: string
  departureTime?: string
  price: number
}

export interface GetAvailableTrainsPayload {
  from: number
  to: number
  date: string
  disableCache: boolean
}

export interface GetAvailableTrainsResponse {
  trains: Train[]
}
