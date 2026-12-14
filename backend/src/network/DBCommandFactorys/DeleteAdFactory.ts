import { ICommandFactory } from "./ICommandFactory";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { DeleteAdDBCommand } from "../DBCommands/DeleteAdDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { AdId } from "../../objects/AdId";

// Структура запроса на удаление объявления:
/**
 * DEL {url} HTTP/x\r\n
 * headers: {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Delete-Ad',
 * 'X-Ad-Id': '12345'
 * }\r\n\n\r 
 * # body - null
 */

export class DeleteAdFactory extends ICommandFactory {
    private parseAdId(rawHttp: RawHttpObject): AdId {
        if (rawHttp.method != "DEL" || rawHttp.headers['X-Command-Name'] != 'Delete-Ad') {
            throw new Error("DeleteAdFactory::createCommand - incorrect method");
        }
        const stringfiedValue = rawHttp.headers['X-Ad-Id'];
        if (stringfiedValue) {
            const parsedValue = Number(stringfiedValue);

            if (!isNaN(parsedValue)) {
                return new AdId(parsedValue);
            }
        }
        throw new Error("DeleteAdFactory::createCommand - HTTP header X-Ad-Id must be valid number");
    }

    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const id: AdId = this.parseAdId(rawHttp);
        let command: IDBCommand = new DeleteAdDBCommand(id);
        return command;
    }
}