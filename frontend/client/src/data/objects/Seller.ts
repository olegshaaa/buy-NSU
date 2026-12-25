import type { Contacts } from "./Contacts.js";

export interface Seller { 
  id: string; 
  name: string; 
  avatar?: string; 
  rating: number; 
  deals: number; 
  contacts: Contacts 
}
