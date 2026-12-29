import { ICommandFactory } from "./ICommandFactory";
import { CreateUserDBCommand } from "../DBCommands/CreateUserDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { User } from '../../objects/User';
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

 
// Структура запроса на создание пользователя:
/**
 * POST {url} HTTP\r\n
 * headers: {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Create-User', # with X- are highlighted custom headers 
 * }\r\n\n\r 
 * body: {
 *  # Данные для public profile
 *  'X-Username': 'username',
 *  'X-Contacts-Vk': '@vk.com.identificator',
 *  'X-Contacts-Phone': '9644654095', # можно не передавать
 *  'X-Contacts-Email': 'v.kozhevnikov@g.nsu.ru', # можно не передавать
 *  'X-Contacts-Tg': '@tg.com.username', # можно не передавать
 *  # Скрытые данные hash + Id
 *  'X-User-Id': '12345', # (обязательно к передаче)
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

export class CreateUserFactory extends ICommandFactory {

    private async createUser(initList: any) : Promise<User> {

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

        // Сбор части passwordHash и UserId
        const userIdentificator = parseNumberField(initList['X-User-Id']);
        if (userIdentificator === null) {
            throw new Error("CreateUserFactory::createCommand - invalid pool 'X-User-Id' in body");
        }

        if (initList['X-Password'] === undefined) {
            throw new Error("CreateUserFactory::createCommand - invalid pool 'X-Password'");
        }
        const password: Password = new Password(initList['X-Password']);
        const pswrdHash: PasswordHash = await password.hash();

        // Итого собрали все для User:
        const user = new User (
            new UserId(userIdentificator),
            username,
            userContacts,
            pswrdHash
        );
        return user;
    }

    public async createCommand(rawHttp: RawHttpObject): Promise<IDBCommand> {
        const user: User = await this.createUser(rawHttp);
        let command: IDBCommand = new CreateUserDBCommand(user);
        return command;
    }

    public async create(token: DBCommandToken): Promise<IDBCommand> {
        const user: User = await this.createUser(token.initializerList);
        let command: IDBCommand = new CreateUserDBCommand(user);
        return command;
    }
}