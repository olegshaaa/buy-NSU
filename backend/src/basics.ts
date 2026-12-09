// Для запуска - в терминале cmd пиши : npx tsx backend/src/basics.ts
// Установи tsx! : npm install -D tsx

import { UserRepository } from "./db/UserRepository";
import { Email } from "./objects/Email";
import { Password } from "./objects/Password";
import { PasswordHash } from "./objects/PasswordHash";
import { PhoneNumber } from "./objects/PhoneNumber";
import { TelegramId } from "./objects/TelegramId";
import { User } from "./objects/User";
import { UserContacts } from "./objects/UserContacts";
import { UserId } from "./objects/UserId";
import { Username } from "./objects/Username";
import { VkId } from "./objects/VkId";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {
    
    var uRepo = new UserRepository();

    console.log(
        await (await uRepo.findByUsername(new Username('password_test')))?.verifyPassword(new Password('testPassword'))
    );

    console.log(
        await (await uRepo.findByUsername(new Username('password_test')))?.verifyPassword(new Password('wrongPassword'))
    );

} basics();


