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
import { VkId } from "./objects/VkId";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {
    


    var user = new User(
        new UserId(),
        'name3',
        new UserContacts(
            new VkId('@vkid'),
            new PhoneNumber('8-800-555-35-35'),
            new Email('test@test.ts'),
            new TelegramId('@tgid')
        ),
        await new Password('test_password').hash()
    );

    var uRepo = new UserRepository();
    
    user.id = await uRepo.createUserWithAutoId(user);

} basics();


