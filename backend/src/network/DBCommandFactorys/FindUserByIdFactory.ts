import { ICommandFactory } from "./ICommandFactory";
import { FindUserByIdDBCommand } from "../DBCommands/FindUserByIdDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { UserId } from "../../objects/UserId";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { DBCommandToken } from "../DBCommandToken";

// Структура запроса на получение человечка:
/**
 * GET {url} HTTP/x\r\n
 * headers: {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Find-User-By-Id',
 * 'X-User-Id': '12345' # Должен быть valid number
 * }\r\n\n\r 
 * # body - null
 */

export class FindUserByIdFactory extends ICommandFactory {
    private parseUserId(initList: any): UserId {
        const stringfiedValue = initList['X-User-Id'];
        if (stringfiedValue) {
            const parsedValue = Number(stringfiedValue);
            if (!isNaN(parsedValue)) {
                return new UserId(parsedValue);
            }
        }
        throw new Error("FindUserByIdFactory::createCommand - HTTP header X-User-Id must be valid number");
    }

    public async createCommand(rawHttp: RawHttpObject): Promise<IDBCommand> {
        const id: UserId = this.parseUserId(rawHttp);
        let command: IDBCommand = new FindUserByIdDBCommand(id);
        return command;
    }

    public async create(token: DBCommandToken): Promise<IDBCommand> {
        const id: UserId = this.parseUserId(token.initializerList);
        let command: IDBCommand = new FindUserByIdDBCommand(id);
        return command;
    }
}