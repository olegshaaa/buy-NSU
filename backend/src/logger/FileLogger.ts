import { DateUtils } from "../utils/DateUtils";
import { ILogger, LogLevel } from "./ILogger";

import * as fs from "fs";

function getTime(): string {
    return DateUtils.getFormattedNowTime();
}

function getLogName(): string {
    const date = new Date();
    return "Log at " + DateUtils.getFormattedNowDay() + '.log';
}

export class FileLogger extends ILogger {
    private stream: fs.WriteStream;
    
    public constructor(logLevel: LogLevel, folderPath: string){
        super(logLevel);

        if (!fs.existsSync(folderPath)) {
            fs.mkdirSync(folderPath, { recursive: true });
        }

        // Открываем стрим в режиме append ('a')
        // Если файла нет — он создастся автоматически
        this.stream = fs.createWriteStream(folderPath + '/' + getLogName(), { flags: 'a' });

        this.stream.write(`\n[new SESSION] at ${DateUtils.getFormattedNowTime()}\n`);
    }

    
    public debug(message: string, ...args: any[]): void {
        if(this.logLevel >= LogLevel.DEBUG) { return; }
        this.stream.write(getTime() + ' [DEBUG] ' + message + '\n');
    }
    
    public info(message: string, ...args: any[]): void {
        if(this.logLevel >= LogLevel.INFO) { return; }
        this.stream.write(getTime() + ' [INFO] ' + message + '\n');
    }
    
    public warn(message: string, ...args: any[]): void {
        if(this.logLevel >= LogLevel.WARNING) { return; }
        this.stream.write(getTime() + ' [WARNING] ' + message + '\n');
    }
    
    public error(message: string, error?: Error | unknown): void {
        if(this.logLevel >= LogLevel.ERROR) { return; }
        this.stream.write(getTime() + ' [ERROR] ' + message + '\n');
    }

}