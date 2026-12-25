import { ICommandFactory } from "./ICommandFactory";
import { FindUserByUsernameDBCommand } from "../DBCommands/FindUserByUsernameDBCommand";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { Username } from "../../objects/Username";
import { unescape } from "node:querystring";
import { DBCommandToken } from "../DBCommandToken";

// Структура запроса на получение человечка:
/**
 * GET {url} HTTP/x\r\n
 * headers: {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Find-User-By-Username',
 * 'X-Username': 'Username' # Должен быть valid username
 * }\r\n\n\r 
 * # body - null
 */

export class FindUserByUsernameFactory extends ICommandFactory {
    private parseUsername(initList: any): Username {
        if(initList['X-Username'] === undefined) {
            throw new Error("FindUserByUsername::createCommand - missed username in headers");
        }
        const username = String(initList['X-Username']);
        return new Username(username);
    }

    public async createCommand(rawHttp: RawHttpObject): Promise<IDBCommand> {
        const username: Username = this.parseUsername(rawHttp);
        let command: IDBCommand = new FindUserByUsernameDBCommand(username);
        return command;
    }

    public async create(token: DBCommandToken): Promise<IDBCommand> {
        const username: Username = this.parseUsername(token.initializerList);
        let command: IDBCommand = new FindUserByUsernameDBCommand(username);
        return command;
    }
}