import { ConsoleLogger } from "./ConsoleLogger";
//<<<<<<< HEAD
import { FileLogger } from './FileLogger';
//=======
import { DualLogger } from "./DualLogger";
//>>>>>>> main
import { ILogger, LogLevel } from "./ILogger";

// export const LOGGER: ILogger = new ConsoleLogger(LogLevel.INFO);
export const LOGGER: ILogger = new DualLogger(LogLevel.INFO, './logs');

export const FILE_LOGGER: ILogger = new FileLogger(LogLevel.INFO, 'backend/logs/backend_logs.log');