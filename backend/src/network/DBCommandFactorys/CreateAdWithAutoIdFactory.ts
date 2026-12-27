import { IDBCommand } from "../DBCommands/IDBCommand";
import { Ad } from "../../objects/Ad";
import { ICommandFactory } from "./ICommandFactory";
import { RawHttpObject } from "../RawHttpObject";
import { CreateAdWithAutoIdDBCommand } from "../DBCommands/CreateAdWithAutoIdDBCommand";
import { AdId } from "../../objects/AdId";
import { UserId } from "../../objects/UserId";
import { Image } from "../../objects/Image";
import { Price } from "../../objects/Price";
import { AdTitle } from "../../objects/AdTitle";
import { AdDescription } from "../../objects/AdDescription";
import { LimitedArray } from "../../objects/LimitedArray";
import { DBCommandToken } from "../DBCommandToken";

// Структура запроса на создание объявления c автоматическим идентификатором:
/**
 * POST {url} HTTP\r\n
 * headers {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Create-Ad-Auto-Id', # with X- are highlighted custom headers 
 * }\r\n\n\r 
 * body {
 * 'X-Owner-Id': '12334131, # обязательное (число)
 * 'X-Title': 'Name', # обязательное ()
 * 'X-Price': '12313', # обязательное  (число)
 * 'X-Description': 'qwerthjhgfdsanbvcx', # необязательное
 * 'X-Images-Urls': ['url1', 'url2'], # необязательное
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

export class CreateAdWithAutoIdFactory extends ICommandFactory {

    private validate(initList: any) : void {
        // Валидация по обязательным параметрам
        if (initList['X-Title'] === undefined) {
            throw new Error("CreateAdFactory::createCommand - missed 'X-Title'");
        }
        if (initList['X-Owner-Id'] === undefined) {
            throw new Error("CreateAdFactory::createCommand - missed 'X-Owner-Id'");
        }
        if (initList['X-Price'] === undefined) {
            throw new Error("CreateAdFactory::createCommand - missed 'X-Price'");
        }

    }

    private createAdWithAutoId(initializerList: any): Ad {
        this.validate(initializerList);

        const ownerIdValue = parseNumberField(initializerList['X-Owner-Id']);
        if (ownerIdValue == null) {
            throw new Error("CreateAdFactory::createCommand - incorrect pool 'X-Owner-Id'");
        }

        const title: string = initializerList['X-Title'];
        const price = parseNumberField(initializerList['X-Price']);
        if (price == null) {
            throw new Error("CreateAdFactory::createCommand - incorrect pool 'X-Price'");
        }

        // Парсим необязательное
        const description = parseOptionalField(initializerList['X-Description'], (v) => new AdDescription(v));
        const imagesUrl = initializerList['X-Images-Urls'];
        let urls = new LimitedArray<Image>(10);
        if( imagesUrl !== undefined) {
            let cntr = 0;
            imagesUrl.array.forEach((element: string) => {
                cntr += 1;
                if (cntr < 10) {
                    urls.push(new Image(element));
                }
            });
        }

        const ad = new Ad(
            new AdId(0),
            new UserId(ownerIdValue),
            new AdTitle(title),
            new Price(price),
            description,
            urls,
            new Date()
        );

        return ad;
    }
 
    public async createCommand(rawHttp: RawHttpObject): Promise<IDBCommand> {
        const adWithAutoId: Ad = this.createAdWithAutoId(rawHttp);
        let command: IDBCommand = new CreateAdWithAutoIdDBCommand(adWithAutoId);
        return command;
    }

    public async create(token: DBCommandToken): Promise<IDBCommand> {
        const adWithAutoId: Ad = this.createAdWithAutoId(token.initializerList);
        let command: IDBCommand = new CreateAdWithAutoIdDBCommand(adWithAutoId);
        return command;
    }
}