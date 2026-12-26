export class DBCommandResult {
    public statusCode: number;
    public body: any;
    public headers: Record<string, string>;

    public constructor(
        statusCode: number, body: any, headers?: Record<string, string>
    ) {
        this.statusCode = statusCode;
        this.body = body;
        this.headers = headers || {};
    }

    public static success(body: any, statusCode: number = 200): DBCommandResult {
        return new DBCommandResult(statusCode, body);
    }

    public static error(message: string, statusCode: number = 500): DBCommandResult {
        return new DBCommandResult(statusCode, { error: message });
    }
}