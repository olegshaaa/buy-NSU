// Для запуска - в терминале cmd пиши : npx tsx backend/src/db/Mydb.ts

// Ниже представлена инициализация главной базы данных проекта

import Database from 'better-sqlite3'
import * as fileSystem from 'fs';


const pathToDB: string = 'backend/data';
const DBname: string = 'data.db';

// Создаём необходимые папки, если они отсутствуют 
// recursive: true создаст все недостающие родительские папки
if (!fileSystem.existsSync(pathToDB)) {
    fileSystem.mkdirSync(pathToDB, { recursive: true });
    console.log('Mydb.ts : Папка data успешно создана.');
} else {
    console.log('Mydb.ts : Папка data уже существует.');
}

export const MainDB = new Database(pathToDB + '/' + DBname);
MainDB.pragma('foreign_keys = ON');

console.log(`Mydb.ts : БД (${DBname}) успешно создан.`);