import { ICommandFactory } from "./ICommandFactory";
import { FindAdByIdDBCommand } from "../DBCommands/FindAdByIdDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { AdId } from "../../objects/AdId";
import { IDBCommand } from "../DBCommands/IDBCommand";


// Структура запроса на получение объявления:
/**
 * GET {url} HTTP/x\r\n
 * headers: {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Find-Ad-By-Id',
 * 'X-Ad-Id': '12345'
 * }\r\n\n\r 
 * # body - null
 */

export class FindAdByIdFactory extends ICommandFactory {
    private parseAdId(rawHttp: RawHttpObject): AdId {
        if (rawHttp.method != "GET" || rawHttp.headers['X-Command-Name'] != 'Find-Ad-By-Id') {
            throw new Error("FindAdByIdFactory::createCommand - incorrect method");
        }
        const stringfiedValue = rawHttp.headers['X-Ad-Id'];
        if (stringfiedValue) {
            const parsedValue = Number(stringfiedValue);

            if (!isNaN(parsedValue)) {
                return new AdId(parsedValue);
            }
        }
        throw new Error("FindAdByIdFactory::createCommand - HTTP header X-Ad-Id must be valid number");
    }


    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const id: AdId = this.parseAdId(rawHttp);
        let command: IDBCommand = new FindAdByIdDBCommand(id);
        return command;
    }
}