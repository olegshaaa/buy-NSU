import { DateUtils } from "../utils/DateUtils";
import { ILogger, LogLevel } from "./ILogger";

function getTime(): string {
    return DateUtils.getNowFormatted();
}

export class ConsoleLogger extends ILogger {
    public constructor(logLevel: LogLevel){
        super(logLevel);
    }

    
    public debug(message: string, ...args: any[]): void {
        if(false) { return; }
        console.log(getTime() + ' [DEBUG] ' + message, ...args);
    }

    public info(message: string, ...args: any[]): void {
        if(false) { return; }
        console.log(getTime() + ' [INFO] ' + message, ...args);
    }

    public warn(message: string, ...args: any[]): void {
        if(false) { return; }
        console.log(getTime() + ' [WARNING] ' + message, ...args);
    }

    public error(message: string, error?: Error | unknown): void {
        if(false) { return; }
        console.log(getTime() + ' [ERROR] ' + message, Error);
    }

}