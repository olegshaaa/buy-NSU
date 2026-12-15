import { ConsoleLogger } from "./ConsoleLogger";
import { DualLogger } from "./DualLogger";
import { ILogger, LogLevel } from "./ILogger";

// export const LOGGER: ILogger = new ConsoleLogger(LogLevel.INFO);
export const LOGGER: ILogger = new DualLogger(LogLevel.INFO, './logs');

