// src/db/UserRepository.ts
// Класс для работы с таблицей пользователей

import { MainDB } from './MainDB.js';
import * as schema from './schema/Index.js';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { eq } from 'drizzle-orm';

import { User } from '../objects/User.js';
import { VkId } from '../objects/VkId.js';
import { UserId } from '../objects/UserId.js';
import { Email } from '../objects/Email.js';
import { UserContacts } from '../objects/UserContacts.js';
import { PhoneNumber } from '../objects/PhoneNumber.js';
import { TelegramId } from '../objects/TelegramId.js';
import { PasswordHash } from '../objects/PasswordHash.js';

export class UserRepository {
    private db = drizzle(MainDB, { schema });

    //

    private async mapRowToUser(row: any): Promise<User> {
        return new User(
            new UserId(row.id),
            row.username,
            new UserContacts(
                new VkId(row.vk),
                new PhoneNumber(row.phone),
                new Email(row.phone),
                new TelegramId(row.telegram),
            ),
            new PasswordHash(row.passwordHash)
        );
    }

    //

    public async createUser(user: User): Promise<void> {
        try {
            await this.db.insert(schema.USERS_TABLE).values({
                id:             user.id.getValue(),
                username:       user.username,
                passwordHash:   user.passwordHash.toString(),
                vk:             user.contacts.vk.toString(),
                phone:          user.contacts.phone?.toString()     || null,
                tg:             user.contacts.telegram?.toString()  || null,
                email:          user.contacts.email?.toString()     || null,
            });
            
            console.log(`UserRepository::createUser : Пользователь ${user.username} успешно создан`);
        } 
        catch (error) {
            console.error(`UserRepository::createUser : Ошибка при создании пользователя ${user.username}: `, error);
            throw error;
        }
    }

    public async createUserWithAutoId(user: User): Promise<UserId> {
        try {
            const [createdRow] = await this.db.insert(schema.USERS_TABLE).values({
                username:       user.username,
                passwordHash:   user.passwordHash.toString(),
                vk:             user.contacts.vk.toString(),
                phone:          user.contacts.phone?.toString()     || null,
                tg:             user.contacts.telegram?.toString()  || null,
                email:          user.contacts.email?.toString()     || null,
            }).returning();
            
            if(createdRow?.id == undefined){
                throw new Error('UserRepository::createUserWothAutoId : Ошибка записи. Невозможно захватить ID : ' + createdRow);
            }

            console.log(`UserRepository::createUser : Пользователь ${user.username} успешно создан, присвоен ID ${createdRow.id}`);
            
            return new UserId(createdRow.id); 
        } 
        catch (error) {
            console.error(`UserRepository::createUser : Ошибка при создании пользователя ${user.username}: `, error);
            throw error;
        }
    }

    public async findById(id: UserId): Promise<User | null> {
        try {
            const row = await this.db
                .select()
                .from(schema.USERS_TABLE)
                .where(eq(schema.USERS_TABLE.id, id.getValue()))
                .get();

            if (!row) {
                console.log(`UserRepository::findById : Пользователь с ID #${id.toString()} не найден`);
                return null;
            }
            
            console.log(`UserRepository::findById : Пользователь с ID #${id.toString()} найден`);
            return this.mapRowToUser(row);
        } 
        catch (error) {
            console.error(`UserRepository::findById : Ошибка при поиске пользователя по ID #${id.toString()} :`, error);
            throw error;
        }
    }

    public async findByUsername(username: string): Promise<User | null> {
        try {
            const row = await this.db
                .select()
                .from(schema.USERS_TABLE)
                .where(eq(schema.USERS_TABLE.username, username))
                .get();

            if (!row) {
                console.log(`UserRepository::findByUsername : Пользователь ${username} не найден`);
                return null;
            }
            
            console.log(`UserRepository::findByUsername : Пользователь ${username} найден`);
            return this.mapRowToUser(row);
        } 
        catch (error) {
            console.error('UserRepository::findByUsername : Ошибка при поиске пользователя по username:', error);
            throw error;
        }
    }

    public async findByEmail(email: Email): Promise<User | null> {
        try {
            const row = await this.db
                .select()
                .from(schema.USERS_TABLE)
                .where(eq(schema.USERS_TABLE.email, email.toString()))
                .get();

            if (!row) {
                console.log(`UserRepository::findByEmail : Пользователь с email ${email.toString()} не найден`);
                return null;
            }
            
            console.log(`UserRepository::findByEmail : Пользователь с email ${email.toString()} найден`);
            return this.mapRowToUser(row);
        } 
        catch (error) {
            console.error(`UserRepository::findByEmail : Ошибка при поиске пользователя по email ${email.toString()}:`, error);
            throw error;
        }
    }

    // public async updateUser(id: UserId, updates: Partial<{
    //     username: string;
    //     vk: string;
    //     phone: string;
    //     tg: string;
    //     email: string;
    // }>): Promise<void> 
    // {
    //     try {
    //         await this.db
    //             .update(schema.USERS_TABLE)
    //             .set(updates)
    //             .where(eq(schema.USERS_TABLE.id, id.getValue()));

    //         console.log(`UserRepository::updateUser : Пользователь с ID ${id} обновлён`);
    //     } 
    //     catch (error) {
    //         console.error(`UserRepository::updateUser : Ошибка при обновлении пользователя с ID ${id}:`, error);
    //         throw error;
    //     }
    // }

    public async deleteUser(id: UserId): Promise<void> {
        try {
            await this.db
                .delete(schema.USERS_TABLE)
                .where(eq(schema.USERS_TABLE.id, id.getValue()));

            console.log(`UserRepository::deleteUser : Пользователь с ID ${id} удалён`);
        } 
        catch (error) {
            console.error(`UserRepository::deleteUser : Ошибка при удалении пользователя с ID ${id}:`, error);
            throw error;
        }
    }

}