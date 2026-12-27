import { ICommandFactory } from "./ICommandFactory";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { User } from "../../objects/User";
import { CreateUserWithAutoIdDBCommand } from "../DBCommands/CreateUserWithAutoIdDBCommand";
import { Username } from '../../objects/Username';
import { UserContacts } from "../../objects/UserContacts";
import { UserId } from '../../objects/UserId';
import { VkId } from '../../objects/VkId';
import { PhoneNumber } from "../../objects/PhoneNumber";
import { Email } from "../../objects/Email";
import { TelegramId } from "../../objects/TelegramId";
import { Password } from "../../objects/Password";
import { PasswordHash } from "../../objects/PasswordHash";
import { DBCommandToken } from "../DBCommandToken";

// Структура запроса на создание пользователя с автоматическим идентификатором:
/**
 * POST {url} HTTP\r\n
 * headers: {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Create-User-Auto-Id', # with X- are highlighted custom headers 
 * }\r\n\n\r 
 * body: {
 *  # Данные для public profile
 *  'X-Username': 'username',
 *  'X-Contacts-Vk': '@vk.com.identificator',
 *  'X-Contacts-Phone': '9644654095', # можно не передавать
 *  'X-Contacts-Email': 'v.kozhevnikov@g.nsu.ru', # можно не передавать
 *  'X-Contacts-Tg': '@tg.com.username', # можно не передавать
 *  # Скрытые данные пароль
 *  'X-Password': '1qwsdf5t87q3468416aw' # Передается пароль (обязательно к передаче)
 * }
 */

function parseNumberField (value: unknown): number | null {
    if (typeof value !== 'string' || value.trim() === '') {
        return null;
    }
    const num = Number(value);
    return isNaN(num) ? null : num;
}

function parseOptionalField<T>(
    value: string | undefined,
    constructor: (val: string) => T
): T | null {
    return value ? constructor(value) : null;
}

export class CreateUserWithAutoIdFactory extends ICommandFactory {
    private async createUserWithAutoId(initList: any): Promise<User> {


        // Сбор части PublicProfile
        if (initList['X-Username'] === undefined) {
            throw new Error("CreateUserFactory::createCommand - missed pool 'X-Username' in body ");
        }
        const username = new Username(initList['X-Username']);


        if (initList['X-Contacts-Vk'] === undefined) {
            throw new Error("CreateUserFactory::createCommand - missed pool 'X-Contacts-Vk' in body ");
        }
        
        // Обязательный параметр
        const vkIdentificator = new VkId(initList['X-Contacts-Vk']);
        const userContacts = new UserContacts(
    vkIdentificator,
    parseOptionalField(initList['X-Contacts-Phone'], (v) => new PhoneNumber(v)),
    parseOptionalField(initList['X-Contacts-Email'], (v) => new Email(v)),
    parseOptionalField(initList['X-Contacts-Telegram'], (v) => new TelegramId(v))
        );

        // Сбор части passwordHash
        if (initList['X-Password'] === undefined) {
            throw new Error("CreateUserFactory::createCommand - invalid pool 'X-Password'");
        }
        const password: Password = new Password(initList['X-Password']);
        const pswrdHash: PasswordHash = await password.hash();

        // Итого собрали все для User:
        const user = new User (
            new UserId(0),
            username,
            userContacts,
            pswrdHash
        );
        return user;
    }

    public async createCommand(rawHttp: RawHttpObject): Promise<IDBCommand> {
        const user: User = await this.createUserWithAutoId(rawHttp);
        let command: IDBCommand = new CreateUserWithAutoIdDBCommand(user);
        return command;
    }

    public async create(token: DBCommandToken): Promise<IDBCommand> {
        const user: User = await this.createUserWithAutoId(token.initializerList);
        let command: IDBCommand = new CreateUserWithAutoIdDBCommand(user);
        return command;
    }
}