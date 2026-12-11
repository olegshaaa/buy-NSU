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