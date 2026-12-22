import type { Contacts } from "./Contacts.js";

export interface Seller { 
  id: string; 
  name: string;
  contacts: Contacts;
}
