import { ICommandFactory } from "./ICommandFactory";
import { UserId } from '../../objects/UserId';
import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { DeleteUserDBCommand } from "../DBCommands/DeleteUserDBCommand";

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
    public parseUserId(rawHttp: RawHttpObject): UserId {
        if (rawHttp.method != "DEL" || rawHttp.headers['X-Command-Name'] != 'Delete-User') {
            throw new Error("DeleteUserFactory::createCommand - incorrect method");
        }
        const stringfiedValue = rawHttp.headers['X-User-Id'];
        if (stringfiedValue) {
            const parsedValue = Number(stringfiedValue);
            if (!isNaN(parsedValue)) {
                return new UserId(parsedValue);
            }
        }
        throw new Error("DeleteUserFactory::createCommand - HTTP header X-User-Id must be valid number");
    }

    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const id: UserId = this.parseUserId(rawHttp);
        let command: IDBCommand = new DeleteUserDBCommand(id);
        return command;
    }
}