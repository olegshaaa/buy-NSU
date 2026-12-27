// Для запуска - в терминале cmd пиши : npx tsx backend/src/basics.ts
// Установи tsx! : npm install -D tsx

import { LOGGER } from "./logger";
import { DBCommandToken, CommandName } from "./network/DBCommandToken";
import { RequestPipeline, ServerConfig, MyHttpServer } from "./network/MyHttpServer";
import { RawHttpObject } from "./network/RawHttpObject";
import { FindAdByIdFactory } from "./network/DBCommandFactorys/FindAdByIdFactory";
import { FindUserByIdFactory } from "./network/DBCommandFactorys/FindUserByIdFactory";
import { FindUserByUsernameFactory } from "./network/DBCommandFactorys/FindUserByUsernameFactory";
import { NetworkAggregator } from "./network/DBCommandFactorys/NetworkAgregator";
import { ICommandFactory } from "./network/DBCommandFactorys/ICommandFactory";
import { CreateAdFactory } from "./network/DBCommandFactorys/CreateAdFactory";
import { CreateAdWithAutoIdFactory } from "./network/DBCommandFactorys/CreateAdWithAutoIdFactory";
import { CreateUserFactory } from "./network/DBCommandFactorys/CreateUserFactory";
import { CreateUserWithAutoIdFactory } from "./network/DBCommandFactorys/CreateUserWithAutoIdFactory";
import { DeleteAdFactory } from "./network/DBCommandFactorys/DeleteAdFactory";
import { DeleteUserFactory } from "./network/DBCommandFactorys/DeleteUserFactory";
import { DBCommandResultCreater } from "./network/DBCommands/DBCommandResultCreater";
import { DBCommandResult } from "./network/DBCommands/DBCommandResult";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {

    LOGGER.debug('Testing debug message');
    LOGGER.info('Testing INFO message');
    LOGGER.warn('Testing WARN message');
    LOGGER.error('Testing ERROR message');

}

basics();
