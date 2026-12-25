import { ICommandFactory } from "./ICommandFactory";
import { UserId } from '../../objects/UserId';
import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { DeleteUserDBCommand } from "../DBCommands/DeleteUserDBCommand";
import { DBCommandToken } from "../DBCommandToken";

// Структура запроса на удаление человечка:
/**
 * DEL {url} HTTP/x\r\n
 * headers: {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Delete-User',
 * 'X-User-Id': '12345' # Должен быть valid number
 * }\r\n\n\r 
 * # body - null
 */

export class DeleteUserFactory extends ICommandFactory {
    public parseUserId(initList: any): UserId {
        const stringfiedValue = initList['X-User-Id'];
        if (stringfiedValue) {
            const parsedValue = Number(stringfiedValue);
            if (!isNaN(parsedValue)) {
                return new UserId(parsedValue);
            }
        }
        throw new Error("DeleteUserFactory::createCommand - HTTP header X-User-Id must be valid number");
    }

    public async createCommand(rawHttp: RawHttpObject): Promise<IDBCommand> {
        const id: UserId = this.parseUserId(rawHttp);
        let command: IDBCommand = new DeleteUserDBCommand(id);
        return command;
    }

    public async create(token: DBCommandToken): Promise<IDBCommand> {
        const id: UserId = this.parseUserId(token.initializerList);
        let command: IDBCommand = new DeleteUserDBCommand(id);
        return command;
    }
}