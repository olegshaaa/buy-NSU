import type { CategoryId } from "./CategoryId";
import type { Condition } from "./Condition";
import type { ListingStatus } from "./ListingStatus";

export interface ListingDraftInput {
  title: string; 
  price: number; 
  category: CategoryId; 
  subcategory: string;
  condition: Condition; 
  description: string; 
  photos: string[];
  location: string; 
  status: ListingStatus;
}
