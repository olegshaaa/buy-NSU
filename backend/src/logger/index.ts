import { ConsoleLogger } from "./ConsoleLogger";
import { FileLogger } from './FileLogger';
import { ILogger, LogLevel } from "./ILogger";

export const LOGGER: ILogger = new ConsoleLogger(LogLevel.INFO);

export const FILE_LOGGER: ILogger = new FileLogger(LogLevel.INFO, 'backend/logs/backend_logs.log');