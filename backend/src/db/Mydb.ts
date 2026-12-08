//Ниже представлено объявление базы данных с привязкой к схеме в файле TablesSchemes.ts
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'


const pathToDB: string = 'bazaaazazaza.db';
export const myDB = new Database(pathToDB);
myDB.pragma('foreign_keys = ON');