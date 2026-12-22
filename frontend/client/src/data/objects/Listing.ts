import type { ListingStatus } from "./ListingStatus"; 
import type { Seller } from "./Seller"; 

export interface Listing {
  id: string; 
  title: string; 
  price: number; 
  oldPrice?: number;
  subcategory: string; 
  description: string; 
  photos: string[]; 
  location: string
  createdAt: number; 
  soldAt?: number; 
  views: number;
  status: ListingStatus; 
  sellerId: string; 
  seller?: Seller;
}
