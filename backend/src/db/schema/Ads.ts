// !!! ПРИ ЛЮБОМ ИЗМЕНЕНИИ СХЕМЫ НЕ ЗАБЫТЬ ОБНОВИТЬ MainDB.ts !!!

import { relations, InferSelectModel } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

import { USERS_TABLE } from './Users';

// Ниже представлена схема таблицы объявлений
/*
    id INTEGER PRIMARY KEY | 
    userId INTEGER NOT NULL | 
    title TEXT NOT NULL (100) | 
    price INTEGER NOT NULL | 
    description TEXT (500) | 
    cratedAt TEXT NOT NULL (25) | 
    photo1 TEXT (100) | ... | photo10 TEXT (100)
*/

export const ADS_TABLE = sqliteTable(
    'ads', 
    {
        id:             integer('id').primaryKey({autoIncrement: true}),
        ownerId:        integer('ownerId').notNull().references(
            () => USERS_TABLE.id, {onDelete: 'cascade'}
        ),
        title:          text('title').notNull(),
        price:          integer('price').notNull(),
        description:    text('description'),
        createdAt:      text('createdAt').notNull(),
        photo1:         text('photo1'),
        photo2:         text('photo2'),
        photo3:         text('photo3'),
        photo4:         text('photo4'),
        photo5:         text('photo5'),
        photo6:         text('photo6'),
        photo7:         text('photo7'),
        photo8:         text('photo8'),
        photo9:         text('photo9'),
        photo10:        text('photo10')
    }
);

export const ADS_RELATIONS = relations(ADS_TABLE,
    ({one}) => ({user: one(USERS_TABLE, {
        fields: [ADS_TABLE.ownerId],
        references: [USERS_TABLE.id],
    })
}));

// Вид строчки в таблице

export type AdRow = InferSelectModel<typeof ADS_TABLE>;
