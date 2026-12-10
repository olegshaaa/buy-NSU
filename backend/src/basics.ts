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
import { LOGGER } from "./logger";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {

    var ad = new Ad(
        new AdId(5),
        new UserId(0),
        new AdTitle('Палочка выручалочка'),
        new Price(42),
        new AdDescription('Чего? Какая ещё палка?'),
        new LimitedArray<Image>(10).push(new Image('uploads/test.png')),
        new Date()
    );

    var randUser = new User(
        new UserId(0),
        new Username('runew2'),
        new UserContacts(
            new VkId('@rvk')
        ),
        await new Password('rand_password').hash()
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

    try { await UserRepository.createUser(admin); }
    catch {}

    randUser.id = await UserRepository.createUserWithAutoId(randUser);

    try { await AdRepository.createAd(ad); }
    catch {
        LOGGER.warn('basics : Объявление уже было создано, создаём дубликат');

        ad.description = new AdDescription('Дубликат объявления');
        ad.id = await AdRepository.createAdWithAutoId(ad);
    }

} basics();


