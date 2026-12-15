import { DateUtils } from "../utils/DateUtils";
import { ConsoleLogger } from "./ConsoleLogger";
import { FileLogger } from "./FileLogger";
import { ILogger, LogLevel } from "./ILogger";

function getTime(): string {
    return DateUtils.getNowFormatted();
}

export class DualLogger extends ILogger {
    private consoleLogger: ConsoleLogger;
    private fileLogger: FileLogger;

    public constructor(logLevel: LogLevel, filePath: string){
        super(logLevel);

        this.consoleLogger = new ConsoleLogger(logLevel);
        this.fileLogger = new FileLogger(logLevel, filePath);
    }

    
    public debug(message: string, ...args: any[]): void {
        this.consoleLogger.debug(message, ...args);
        this.fileLogger.debug(message, ...args);
    }

    public info(message: string, ...args: any[]): void {
        this.consoleLogger.info(message, ...args);
        this.fileLogger.info(message, ...args);
    }

    public warn(message: string, ...args: any[]): void {
        this.consoleLogger.warn(message, ...args);
        this.fileLogger.warn(message, ...args);
    }

    public error(message: string, error?: Error | unknown): void {
        this.consoleLogger.warn(message, error);
        this.fileLogger.warn(message, error);
    }

}