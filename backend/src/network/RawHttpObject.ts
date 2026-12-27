export class RawHttpObject {
    public method: string | null;
    public url: string;
    public headers: Record<string, string | string[]>;
    public body: any;
    public query: Record<string, string> | null;

    public constructor (
        method: string,
        url: string,
        headers: Record<string, string| string[]>,
        body: any,
        query: Record<string, string> | null
    ) {
        this.method = method;
        this.url = url;
        this.headers = headers;
        this.body = body;
        this.query = query;
    }
}