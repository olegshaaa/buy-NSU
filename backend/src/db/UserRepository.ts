// Класс для работы с таблицей пользователей

import { MainDB } from './MainDB.js';
import * as schema from './schema/Index.js';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { eq } from 'drizzle-orm';

import { LOGGER } from '../logger/index.js';

import { User } from '../objects/User.js';
import { VkId } from '../objects/VkId.js';
import { UserId } from '../objects/UserId.js';
import { Email } from '../objects/Email.js';
import { UserContacts } from '../objects/UserContacts.js';
import { PhoneNumber } from '../objects/PhoneNumber.js';
import { TelegramId } from '../objects/TelegramId.js';
import { PasswordHash } from '../objects/PasswordHash.js';
import { Username } from '../objects/Username.js';
import { TypeUtils } from '../utils/TypeUtils.js';

export class UserRepository {
    private static db = drizzle(MainDB, { schema });

    //

    private static async rowToUser(row: schema.UserRow): Promise<User> {
        // Обязательные поля
        var user = new User(
            new UserId(row.id),
            new Username(row.username),
            new UserContacts(
                new VkId(row.vk),
                null,
                null,
                null,
            ),
            new PasswordHash(row.passwordHash)
        );

        // Необязательные поля
        if  (row.tg !== null)       { user.contacts.telegram = new TelegramId(row.tg); }
        if  (row.phone !== null)    { user.contacts.phone = new PhoneNumber(row.phone); }
        if  (row.email !== null)    { user.contacts.email = new Email(row.email); }
        
        return user;
    }
    
    private static userToRow(user: User): schema.UserRow
    {
        return {
            id:             user.id.getValue(),
            username:       user.username.toString(),
            passwordHash:   user.passwordHash.toString(),
            vk:             user.contacts.vk.toString(),
            phone:          user.contacts.phone?.toString()     || null,
            tg:             user.contacts.telegram?.toString()  || null,
            email:          user.contacts.email?.toString()     || null,
        };
    }

    private static deleteIdInRow(row: schema.UserRow) {
        const { id, ...rowWithOutId } = row;
        return rowWithOutId
    }

    //

    public static async createUser(user: User): Promise<void> {
        try {
            await UserRepository.db
                .insert(schema.USERS_TABLE)
                .values(UserRepository.userToRow(user));
            
            LOGGER.info(`UserRepository::createUser : Пользователь ${user.username} успешно создан`);
        } 
        catch (error) {
            LOGGER.error(`UserRepository::createUser : Ошибка при создании пользователя ${user.username}: `, error);
            throw error;
        }
    }

    public static async createUserWithAutoId(user: User): Promise<UserId> {
        try {
            const rowWithoutId = TypeUtils.omit(
                UserRepository.userToRow(user),
                'id'
            );

            const [createdRow] = await UserRepository.db
                .insert(schema.USERS_TABLE)
                .values(rowWithoutId)
                .returning();
            
            if(createdRow?.id == undefined){
                throw new Error('UserRepository::createUserWothAutoId : Ошибка записи. Невозможно захватить ID : ' + createdRow);
            }

            LOGGER.info(`UserRepository::createUserWothAutoId : Пользователь ${user.username} успешно создан, присвоен ID ${createdRow.id}`);
            
            return new UserId(createdRow.id); 
        } 
        catch (error) {
            LOGGER.error(`UserRepository::createUserWothAutoId : Ошибка при создании пользователя ${user.username}: `, error);
            throw error;
        }
    }

    public static async findById(id: UserId): Promise<User | null> {
        try {
            const row = await UserRepository.db
                .select()
                .from(schema.USERS_TABLE)
                .where(eq(schema.USERS_TABLE.id, id.getValue()))
                .get();

            if (!row) {
                LOGGER.info(`UserRepository::findById : Пользователь с ID #${id.toString()} не найден`);
                return null;
            }
            
            LOGGER.info(`UserRepository::findById : Пользователь с ID #${id.toString()} найден`);
            return UserRepository.rowToUser(row);
        } 
        catch (error) {
            LOGGER.error(`UserRepository::findById : Ошибка при поиске пользователя по ID #${id.toString()} :`, error);
            throw error;
        }
    }

    public static async findByUsername(username: Username): Promise<User | null> {
        try {
            const row = await UserRepository.db
                .select()
                .from(schema.USERS_TABLE)
                .where(eq(schema.USERS_TABLE.username, username.toString()))
                .get();

            if (!row) {
                LOGGER.info(`UserRepository::findByUsername : Пользователь ${username.toString()} не найден`);
                return null;
            }
            
            LOGGER.info(`UserRepository::findByUsername : Пользователь ${username.toString()} найден`);
            return UserRepository.rowToUser(row);
        } 
        catch (error) {
            LOGGER.error('UserRepository::findByUsername : Ошибка при поиске пользователя по username:', error);
            throw error;
        }
    }

    public static async updateUser(
        id: UserId, 
        updates: Partial<schema.UserRow>
    ): Promise<void> 
    {
        try {
            if(updates.id !== undefined){
                throw new Error('UserRepository::updateUser : Невозможно изменить ID пользователя');
            }

            await UserRepository.db
                .update(schema.USERS_TABLE)
                .set(updates)
                .where(eq(schema.USERS_TABLE.id, id.getValue()));

            LOGGER.info(`UserRepository::updateUser : Пользователь с ID ${id} обновлён`);
        } 
        catch (error) {
            LOGGER.error(`UserRepository::updateUser : Ошибка при обновлении пользователя с ID ${id}:`, error);
            throw error;
        }
    }

    public static async deleteUser(id: UserId): Promise<void> {
        try {
            await UserRepository.db
                .delete(schema.USERS_TABLE)
                .where(eq(schema.USERS_TABLE.id, id.getValue()));

            LOGGER.info(`UserRepository::deleteUser : Пользователь с ID ${id} удалён`);
        } 
        catch (error) {
            LOGGER.error(`UserRepository::deleteUser : Ошибка при удалении пользователя с ID ${id}:`, error);
            throw error;
        }
    }

}