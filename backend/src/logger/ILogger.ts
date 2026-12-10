export enum LogLevel {
    DEBUG = 0,
    INFO,
    WARNING,
    ERROR
}

export abstract class ILogger {
    protected logLevel: LogLevel;

    public constructor(logLevel: LogLevel = LogLevel.INFO) {
        this.logLevel = logLevel;
    }

    public setLevel(newLevel : LogLevel) {
        this.logLevel = newLevel;    
    }

    // public abstract debug(message : string): void;
    // public abstract info(message : string): void;
    // public abstract warn(message : string): void;
    // public abstract error(message : string): void;

    public abstract debug(message: string, ...args: any[]): void;
    public abstract info(message: string, ...args: any[]): void;
    public abstract warn(message: string, ...args: any[]): void;
    public abstract error(message: string, error?: Error | unknown): void;

}