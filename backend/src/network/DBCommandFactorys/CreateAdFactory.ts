import { ICommandFactory } from "./ICommandFactory";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { CreateAdDBCommand } from "../DBCommands/CreateAdDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { Ad } from "../../objects/Ad";
import { AdTitle } from "../../objects/AdTitle"
import { Image } from "../../objects/Image";
import { Price } from "../../objects/Price";
import { AdId } from "../../objects/AdId";
import { UserId } from "../../objects/UserId";
import { LimitedArray } from "../../objects/LimitedArray";
import { AdDescription } from "../../objects/AdDescription";
import { DBCommandToken } from "../DBCommandToken";

// Структура запроса на создание объявления:
/**
 * POST {url} HTTP\r\n
 * headers {
 * 'Content-Type': 'application/json', # или 'application/json; charset=utf-8'
 * 'X-Command-Name': 'Create-Ad', # with X- are highlighted custom headers 
 * }\r\n\n\r 
 * body {
 * 'X-Ad-Id': '1234124', # обязательное (число)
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


export class CreateAdFactory extends ICommandFactory {

    private validate(initList: any) : void {
        // Валидация по обязательным параметрам
        if (initList['X-Ad-Id'] === undefined) {
            throw new Error("CreateAdFactory::createCommand - missed 'X-Ad-Id'");
        }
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

    public createAd(initializerList: any): Ad {
        //initializer - list это по сути rawHttp.body
        this.validate(initializerList);

        const adIdValue = parseNumberField(initializerList['X-Ad-Id']);
        if (adIdValue == null) {
            throw new Error("CreateAdFactory::createCommand - incorrect pool 'X-Ad-Id'");
        }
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
        if (imagesUrl !== undefined) {
            if (!Array.isArray(imagesUrl)) {
                throw new Error("CreateAdFactory::createCommand - 'X-Images-Urls' must be an array");
            }
            
            const limitedUrls = imagesUrl.slice(0, 10);
            
            limitedUrls.forEach((url: any) => {
                if (typeof url !== 'string' || url.trim() === '') {
                    throw new Error("CreateAdFactory::createCommand - Each element in 'X-Images-Urls' must be a non-empty string");
                }
                urls.push(new Image(url));
            });
        }

        const ad = new Ad(
            new AdId(adIdValue),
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
        const ad: Ad = this.createAd(rawHttp);
        let command: IDBCommand = new CreateAdDBCommand(ad);
        return command;
    }

    public async create(token: DBCommandToken): Promise<IDBCommand> {
        const ad: Ad = this.createAd(token.initializerList);
        let command: IDBCommand = new CreateAdDBCommand(ad);
        return command;
    }
}