// Для запуска - в терминале cmd пиши : npx tsx backend/src/db/MainDB.ts

// Ниже представлена инициализация главной базы данных проекта

import Database from 'better-sqlite3'
import * as fileSystem from 'fs';
import { LOGGER } from '../logger';


const pathToDB: string = 'backend/data';
const DBname: string = 'data.db';

// Создаём необходимые папки, если они отсутствуют 
// recursive: true создаст все недостающие родительские папки
if (!fileSystem.existsSync(pathToDB)) {
    fileSystem.mkdirSync(pathToDB, { recursive: true });
    LOGGER.info('MainDB.ts : Папка data успешно создана.');
} else {
    LOGGER.info('MainDB.ts : Папка data уже существует.');
}

export const MainDB = new Database(pathToDB + '/' + DBname);
MainDB.pragma('foreign_keys = ON');

LOGGER.info(`MainDB.ts : Объект MainDB (${DBname}) успешно инициализирован.`);

// Создаём таблицы в MainDB 
MainDB.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        vk TEXT NOT NULL,
        passwordHash TEXT NOT NULL,
        phone TEXT,
        tg TEXT,
        email TEXT
        );
`);
LOGGER.info(`MainDB.ts : Таблица users успешно создана/уже существует в MainDB.`);

MainDB.exec(`
    CREATE TABLE IF NOT EXISTS ads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ownerId INTEGER NOT NULL,
        title TEXT NOT NULL,
        price INTEGER NOT NULL,
        description TEXT,
        createdAt TEXT NOT NULL,
        photo1 TEXT, photo2 TEXT, photo3 TEXT, photo4 TEXT, photo5 TEXT,
        photo6 TEXT, photo7 TEXT, photo8 TEXT, photo9 TEXT, photo10 TEXT,
        FOREIGN KEY (ownerId) REFERENCES users(id) ON DELETE CASCADE
        );
`);
LOGGER.info(`MainDB.ts : Таблица ads успешно создана/уже существует в MainDB.`);