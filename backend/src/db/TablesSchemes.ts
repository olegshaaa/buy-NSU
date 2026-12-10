import { relations } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

// Ниже представлена схема заголовка таблицы пользователей
/*
 * id INTEGER PRIMARY KEY AUTOINCREMENT | username TEXT NOT NULL UNIQUE | vk TEXT NOT NULL |  phone TEXT | tg TEXT | email TEXT
*/

export const usersTable = sqliteTable('users', {
    id: integer('id').primaryKey({autoIncrement: true}),
    username: text('username').notNull().unique(),
    vk: text('vk').notNull(),
    phone: text('phone'),
    tg: text('tg'),
    email: text('email')
});

// Ниже представлена схема таблицы объявлений
/*
 * id INTEGER PRIMARY KEY | userId INTEGER NOT NULL | title TEXT NOT NULL (100) | price INTEGER NOT NULL | description TEXT (500) | status TEXT NOT NULL | cratedAt TEXT NOT NULL (25) | photo1 TEXT (100) | ... | photo10 TEXT (100)
*/

export const adTable = sqliteTable('ads', {
    id: integer('id').primaryKey({autoIncrement: true}),
    userId: integer('userId').notNull().references(
        () => usersTable.id, {onDelete: 'cascade'}
    ),
    title: text('title').notNull(), // Заголовок (название)
    price: integer('price').notNull(), // Цена
    description: text('description'), // описание товара
    status: text('status').notNull(), // Статус объявление (предполагается наличие таких: Активно, Продано, Архивировано)
    createdAt: text('createdAt').notNull(), // Дата создания есть строка формата "dd.mm.yy hh:mm:ss"
    photo1: text('photo1'), // Путь к фотографии
    photo2: text('photo2'), 
    photo3: text('photo3'),
    photo4: text('photo4'),
    photo5: text('photo5'),
    photo6: text('photo6'),
    photo7: text('photo7'),
    photo8: text('photo8'),
    photo9: text('photo9'),
    photo10: text('photo10'),
});

export const userRealtions = relations(usersTable,
    ({ many }) => ({
        adTable: many(adTable)
    }),
);

export const adRelations = relations(adTable,
    ({one}) => ({user: one(usersTable, {
        fields: [adTable.userId],
        references: [usersTable.id],
    })
}));