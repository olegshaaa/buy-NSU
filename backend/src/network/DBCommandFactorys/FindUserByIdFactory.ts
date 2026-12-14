import { ICommandFactory } from "./ICommandFactory";
import { FindUserByIdDBCommand } from "../DBCommands/FindUserByIdDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { UserId } from "../../objects/UserId";
import { IDBCommand } from "../DBCommands/IDBCommand";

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
    private parseUserId(rawHttp: RawHttpObject): UserId {
        if (rawHttp.method != "GET" || rawHttp.headers['X-Command-Name'] != 'Fing-User-By-Id') {
            throw new Error("FindUserByIdFactory::createCommand - incorrect method");
        }
        const stringfiedValue = rawHttp.headers['X-User-Id'];
        if (stringfiedValue) {
            const parsedValue = Number(stringfiedValue);
            if (!isNaN(parsedValue)) {
                return new UserId(parsedValue);
            }
        }
        throw new Error("FindUserByIdFactory::createCommand - HTTP header X-User-Id must be valid number");
    }

    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const id: UserId = this.parseUserId(rawHttp);
        let command: IDBCommand = new FindUserByIdDBCommand(id);
        return command;
    }
}