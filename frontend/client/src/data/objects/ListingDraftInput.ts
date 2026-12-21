import type { ListingStatus } from './ListingStatus'

export interface ListingDraftInput {
  title: string
  price: number
  description: string
  photos: string[]
  location: string
  status: ListingStatus
}