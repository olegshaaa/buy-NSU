// Для запуска - в терминале cmd пиши : npx tsx backend/src/basics.ts
// Установи tsx! : npm install -D tsx

import { LOGGER } from "./logger";
import { DBCommandToken, CommandName } from "./network/DBCommandToken";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {

    LOGGER.debug('Testing debug message');
    LOGGER.info('Testing INFO message');
    LOGGER.warn('Testing WARN message');
    LOGGER.error('Testing ERROR message');

    const a = new DBCommandToken('X-Find-User-By-Id', {});
    

}

basics();
