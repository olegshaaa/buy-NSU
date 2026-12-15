import type { Condition } from "./Condition";
import type { CategoryId } from "./CategoryId"; 
import type { ListingStatus } from "./ListingStatus"; 
import type { Seller } from "./Seller"; 

export interface Listing {
  id: string; 
  title: string; 
  price: number; 
  oldPrice?: number
  category: CategoryId; 
  subcategory: string; 
  condition: Condition
  description: string; 
  photos: string[]; 
  location: string
  createdAt: number; 
  soldAt?: number; 
  views: number
  status: ListingStatus; 
  sellerId: string; 
  seller?: Seller
}
