import { LOGGER } from "../logger";
import { CommandName, DBCommandToken } from "./DBCommandToken";
import { RawHttpObject } from "./RawHttpObject";

// RawHttpObject
/**
 * Виды запросов:
 * POST, GET, DELETE
 * 1) POST: В headers только 'X-Command-Name', и в body лежат уже параметры для фабрик
 * 2) GET: Только headers может быть 'X-Username', 'X-Ad-Id', 'X-User-Id'
 * 3) DELETE: Только headers может быть 'X-User-Id', 'X-Ad-Id'
 */

// Имеется возможность переписать это через IDBCommandTokenFactory и от нее наследовать, далее уже наследников наплодить

export class DBCommandTokenFactory {
    public static create(rawHttp: RawHttpObject): DBCommandToken {
        const name = rawHttp.headers['X-Command-Name'] as CommandName;
        if (rawHttp.body) {
            return new DBCommandToken(name, rawHttp.body);
        }
        if (rawHttp.headers['X-Username']) {
            return new DBCommandToken(name, {'X-Username': rawHttp.headers['X-Username']});
        }
        if (rawHttp.headers['X-Ad-Id']) {
            return new DBCommandToken(name, {'X-Ad-Id': rawHttp.headers['X-Ad-Id']});
        }
        if (rawHttp.headers['X-User-Id']) {
            return new DBCommandToken(name, {'X-User-Id': rawHttp.headers['X-User-Id']});
        }
        throw new Error('DBCommandTokenFactory::create - invalid RawHttpobject was getted');
    }
}