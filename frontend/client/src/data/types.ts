export type CategoryId = 'study' | 'tech' | 'home' | 'clothes'
export type Condition = 'new' | 'like-new' | 'used'
export type ListingStatus = 'active' | 'sold' | 'draft' | 'archived'

export interface Contacts { email: string; vk?: string; tg?: string }

export interface Seller { id: string; name: string; avatar?: string; rating: number; deals: number; contacts: Contacts }

export interface Listing {
  id: string; title: string; price: number; oldPrice?: number
  category: CategoryId; subcategory: string; condition: Condition
  description: string; photos: string[]; location: string
  createdAt: number; soldAt?: number; views: number
  status: ListingStatus; sellerId: string; seller?: Seller
}

export interface ListingDraftInput {
  title: string; price: number; category: CategoryId; subcategory: string
  condition: Condition; description: string; photos: string[]
  location: string; status: ListingStatus
}

export interface UserProfile { name: string; about: string; email: string; avatar: string; rating: number; reviews: number; vk: string; tg: string }
export interface Toast { id: number; message: string; icon: string; actionLabel?: string; onAction?: () => void; duration: number }