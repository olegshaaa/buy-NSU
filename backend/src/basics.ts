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
import { CreateUserWithAutoIdDBCommand } from "./network/DBCommands/CreateUserWithAutoIdDBCommand";
import { DeleteUserDBCommand } from "./network/DBCommands/DeleteUserDBCommand";
import { FindUserByUsernameDBCommand } from "./network/DBCommands/FindUserByUsernameDBCommand";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {


} basics();


