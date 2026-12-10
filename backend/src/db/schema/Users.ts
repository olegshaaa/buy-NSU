// !!! ПРИ ЛЮБОМ ИЗМЕНЕНИИ СХЕМЫ НЕ ЗАБЫТЬ ОБНОВИТЬ MainDB.ts !!!

import { relations, InferSelectModel } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

import { ADS_TABLE } from './Ads';

// Ниже представлена схема заголовка таблицы пользователей
/*
    id INTEGER PRIMARY KEY AUTOINCREMENT | 
    username TEXT NOT NULL UNIQUE | 
    vk TEXT NOT NULL | 
    passwordHash TEXT NOT NULL | 
    phone TEXT | 
    tg TEXT | 
    email TEXT
*/

export const USERS_TABLE = sqliteTable(
    'users', 
    {
        id:             integer('id').primaryKey({autoIncrement: true}),
        username:       text('username').notNull().unique(),
        passwordHash:   text('passwordHash').notNull(),
        vk:             text('vk').notNull(),
        phone:          text('phone'),
        tg:             text('tg'),
        email:          text('email')
    }
);

export const USERS_REALTIONS = relations(USERS_TABLE,
    ({ many }) => ({
        ADS_TABLE: many(ADS_TABLE)
    }),
);

// Вид строчки в таблице

export type UserRow = InferSelectModel<typeof USERS_TABLE>;
