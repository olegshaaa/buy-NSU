// Для запуска - в терминале cmd пиши : npx tsx backend/src/basics.ts
// Установи tsx! : npm install -D tsx

import { AdRepository } from "./db/AdRepository";
import { Ad } from "./objects/Ad";
import { AdDescription } from "./objects/AdDescription";
import { AdId } from "./objects/AdId";
import { AdTitle } from "./objects/AdTitle";
import { Image } from "./objects/Image";
import { LimitedArray } from "./objects/LimitedArray";
import { Price } from "./objects/Price";
import { UserId } from "./objects/UserId";
import { DateUtils } from "./utils/DateUtils";
import { User } from "./objects/User";
import { UserContacts } from "./objects/UserContacts";
import { VkId } from "./objects/VkId";
import { PhoneNumber } from "./objects/PhoneNumber";
import { Username } from "./objects/Username";
import { Password } from "./objects/Password";
import { UserRepository } from "./db/UserRepository";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {
    
    const adRepo = new AdRepository();
    const usRepo = new UserRepository();
    const dateUtils = new DateUtils();

    var ad = new Ad(
        new AdId(5),
        new UserId(0),
        new AdTitle('Палочка выручалочка'),
        new Price(42),
        new AdDescription('Чего? Какая ещё палка?'),
        new LimitedArray<Image>(10).push(new Image('uploads/test.png')),
        new Date()
    );

    const admin = new User(
        new UserId(0),
        new Username('Admin'),
        new UserContacts(
            new VkId('@vk_admin'),
            new PhoneNumber('+7-800 55 5-35 -  35'),
            null, null
        ),
        await new Password('admin1234').hash()
    );

    try { await usRepo.createUser(admin); }
    catch {} 

    adRepo.createAd(ad);

} basics();


