export class ICommandResult {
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
}