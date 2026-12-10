import { ConsoleLogger } from "./ConsoleLogger";
import { ILogger, LogLevel } from "./ILogger";

export const LOGGER: ILogger = new ConsoleLogger(LogLevel.INFO);

