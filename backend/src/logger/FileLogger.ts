/*<<<<<<< HEAD
import { DateUtils } from '../utils/DateUtils.js';
import { ILogger, LogLevel } from './ILogger.js';
import * as fs from 'fs';
import * as path from 'path';

function getTime(): string {
    return DateUtils.getNowFormatted();
}

export class FileLogger extends ILogger {
    private pathToFile: string;
    private writeStream: fs.WriteStream | null = null;

    public constructor(logLevel: LogLevel = LogLevel.INFO, pathToFile: string) {
        super(logLevel);
        this.pathToFile = pathToFile;
        const dir = path.dirname(pathToFile);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, {recursive: true});
        }

        this.writeStream = fs.createWriteStream(pathToFile, { flags: 'a' });
    }

    private write(level: string, message: string, args: any[]): void {
        const timestamp = getTime();
        const formattedArgs = (args.length > 0)
        ? ' ' + args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : String(arg)).join(' ')
        : '';

        const logEntry = `${timestamp} [${level}] ${message}${formattedArgs}\n`;
        if (this.writeStream) {
            this.writeStream.write(logEntry);
        }
    }

    public setLevel(newLevel : LogLevel) {
        this.logLevel = newLevel;    
    }

    public debug(message: string, ...args: any[]): void {
        this.write('DEBUG', message, args);
    }

    public info(message: string, ...args: any[]): void{
        this.write('INFO', message, args);
    }

    public warn(message: string, ...args: any[]): void{
        this.write('WARN', message, args);
    }

    public error(message: string, error?: Error | unknown): void{
        let errorMessage = message;
        if (error instanceof Error) {
            errorMessage += `\n${error.stack || error.message}`
        } else if (error) {
            errorMessage += `\n${JSON.stringify(error)}`
        }
        this.write('ERROR', errorMessage, []);
    }

    public dispose(): void {
        if (this.writeStream) {
            this.writeStream.end();
            this.writeStream = null;
        }
    }
}
=======*/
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

//>>>>>>> main
}