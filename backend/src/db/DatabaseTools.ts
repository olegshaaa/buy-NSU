// В этом модуле описаны основные функции - запросы к базе данных
// Запросы работают с объектами из /src/objects

import { myDB } from './Mydb.js'
import * as schema from './TablesSchemes.js'
import { and, eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/better-sqlite3' 

import { User } from '../objects/User.js'
import { Ad } from '../objects/Ad.js'


// Типовые запросы к базе:
/*
* 
* Получение информации о пользователе по его username
* Удаление пользователя со всеми связанными объявлениями (тоже owner)
* Создание нового пользователя 
* Изменение данных в профиле пользователя (только owner)
* 
* Получение информации обо всем объявлении по названию (доступ у всех)
* Удаление объявления (доступ только owner)
* Создание новго объявления
* Изменение данных в объявлении (только owner)
* 
* 
* 
* class AbstractDB {
*   private db;
*   public create(Object): void
*   public delete(name): void
*   public update(oldName, newObject): void
*   public find(name): Object
* }
*/


export class DatabaseTools {
    private mdb = drizzle(myDB, { schema });

    // Новенький 
    public async createUser(newUser: User) : Promise<void> {
        // Сначала берем username
        const pogremyxa: string = newUser.getUserName();
        // далее координты юзера
        const { phone, email, telegram, vk } = newUser.contacts;

        await this.mdb.insert(schema.usersTable).values({
            username: pogremyxa,
            vk: vk?.toString() ?? "@default.vk.id",
            phone: phone?.toString() ?? null,
            tg: telegram?.toString() ?? null,
            email: email?.toString() ?? null,
        });
    }

    // Бывалый меняет свои параметры
    public async updateUserByUsername(oldUsername: string, updatedUser: User) : Promise<void> {
        // Проверка на существование пользователя
        const [existingUser] =  await this.mdb.
        select().
        from(schema.usersTable).
        where(eq(schema.usersTable.username, oldUsername));

        if (!existingUser) {
            throw new Error(`DatabaseTools::updateUserByName "${oldUsername}" не найден`);
        }

        // собираем координаты
        const { phone, email, telegram, vk } = updatedUser.contacts;

        try {
            await this.mdb.update(schema.usersTable).set({
                username: updatedUser.getUserName(),
                vk: vk?.toString() ?? "@default.vk.id",
                phone: phone?.toString() ?? null,
                tg: telegram?.toString() ?? null,
                email: email?.toString() ?? null,
            }).where(eq(schema.usersTable.username, oldUsername));
        } catch(error: unknown) {
            if (
                error instanceof Error &&
                error.message.includes('UNIQUE constraint failed')
            ) {
                throw new Error(`DatabaseTools::updateUserByName "${updatedUser.getUserName()}" имя уже занято`);
            }

            throw error;
        }
    }

    // Получить коммерсанта (при ошибке вернет undefined)
    public getUserByUsername(username: string) {
        return this.mdb.select().from(schema.usersTable).where(
            eq(schema.usersTable.username, username)
        ).get();
    }

    // Удаление негодяя
    public deleteUserWithAds(username: string) : void {
        // Транзакция - операция, которая выполняется либо полностью либо не выполняется
        this.mdb.transaction((tx) => {
            //Поиск пользователя по имени
            const user = tx
                .select({ id: schema.usersTable.id })
                .from(schema.usersTable)
                .where(eq(schema.usersTable.username, username))
                .get();

            if (!user) {
                throw new Error(`DatabaseTools::deleteUserWithAds "${username}" не существует пользователя`);
            }

            tx.delete(schema.adTable)
              .where(
                eq(schema.adTable.userId, user.id)
              ).run();

            tx.delete(schema.usersTable)
              .where(
                eq(schema.usersTable.id, user.id)
              ).run();
        });
    }

    // Получение объявы по нику коммерсанта и именовании объявления
    public getAdByUserAndTitle(username: string, title: string) {
        return this.mdb.transaction((tx) => {
            // получаем идентификатор человечка
            const user = tx
                .select({ id: schema.usersTable.id })
                .from(schema.usersTable)
                .where(
                    eq(schema.usersTable.username, username)
                ).get();

            // Кто виноват? (Трамп)
            if (!user) {
                throw new Error(`DatabaseTools::getAdByUserAndTitle "${username}" не существует пользователя`);
            }
            
            // И стартуем
            return tx
                .select()
                .from(schema.adTable)
                .where(
                    and(
                        eq(schema.adTable.userId, user.id),
                        eq(schema.adTable.title, title)
                    )
                ).get()
        });
    }

    // Удаление объявления
    public deleteAdByUser(username: string, title: string): void {
        this.mdb.transaction((tx) => {

            const user = tx
                .select({ id: schema.usersTable.id })
                .from(schema.usersTable)
                .where(eq(schema.usersTable.username, username))
                .get();

            if (!user) {
                throw new Error(`DatabaseTools::deleteAdByUser "${username}" не существует пользователя`);
            }

            const ad = tx
                .select({ id: schema.adTable.id })
                .from(schema.adTable)
                .where(
                    and(
                        eq(schema.adTable.userId, user.id),
                        eq(schema.adTable.title, title)
                    )
                ).get();

            if (!ad) {
                throw new Error(`DatabaseTools::deleteAdByUser неверное имя пользователя или название`);
            }

            tx.delete(schema.adTable).
            where(
                eq(schema.adTable.id, ad.id)
            ).run();
        });
    }

    public createAd(newAd: Ad) : void {
    }
}