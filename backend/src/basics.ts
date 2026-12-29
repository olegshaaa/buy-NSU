// Для запуска - в терминале cmd пиши : npx tsx backend/src/basics.ts
// Установи tsx! : npm install -D tsx

import { LOGGER } from "./logger";
import { DBCommandToken, CommandName } from "./network/DBCommandToken";
import { RequestPipeline, ServerConfig, MyHttpServer } from "./network/MyHttpServer";
import { RawHttpObject } from "./network/RawHttpObject";
import { DBCommandResultCreater } from "./network/DBCommands/DBCommandResultCreater";
import { DBCommandResult } from "./network/DBCommands/DBCommandResult";
import { DBCommandTokenFactory } from "./network/DBCommandTokenFactory";
import { NETWORK_AGGREGATOR } from "./network/DBCommandFactorys";

// async - помечание, что функция будет выполняться асинхронно и возвращает промис
// await - указание дождаться вычисления промиса, можно только использовать в async функциях

async function basics() {

    LOGGER.debug('Testing debug message');
    LOGGER.info('Testing INFO message');
    LOGGER.warn('Testing WARN message');
    LOGGER.error('Testing ERROR message');

    const cmdPrcs: DBCommandResultCreater = new DBCommandResultCreater();

    const reqPipe: RequestPipeline = new RequestPipeline(NETWORK_AGGREGATOR, cmdPrcs);

    const serverConf: ServerConfig = new ServerConfig(8732, "localhost");
    let serv: MyHttpServer = new MyHttpServer(serverConf, reqPipe);
    serv.start();
    
    
}

basics();
