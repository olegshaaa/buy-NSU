import { DateUtils } from "../utils/DateUtils";
import { ILogger, LogLevel } from "./ILogger";

import * as fs from "fs";

function getTime(): string {
    return DateUtils.getNowFormatted();
}

export class FileLogger extends ILogger {
    private filePath: string;
    
    public constructor(logLevel: LogLevel, folderPath: string){
        super(logLevel);

        this.filePath = folderPath;
    }

    
    public debug(message: string, ...args: any[]): void {
        if(false) { return; }
        fs.writeFileSync(this.filePath, getTime() + ' [DEBUG] ' + message);
    }
    
    public info(message: string, ...args: any[]): void {
        if(false) { return; }
        fs.writeFileSync(this.filePath, getTime() + ' [INFO] ' + message);
    }
    
    public warn(message: string, ...args: any[]): void {
        if(false) { return; }
        fs.writeFileSync(this.filePath, getTime() + ' [WARNING] ' + message);
    }
    
    public error(message: string, error?: Error | unknown): void {
        if(false) { return; }
        fs.writeFileSync(this.filePath, getTime() + ' [ERROR] ' + message);
    }

}