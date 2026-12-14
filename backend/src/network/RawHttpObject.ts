import {IncomingHttpHeaders } from "node:http";

export class RawHttpObject {
    public method: string;
    public url: string;
    public headers: Record<string, string | string[]>;
    public body: any;
    public query: Record<string, string>
    public params?: Record<string, string>;

    public constructor (
        method: string,
        url: string,
        headers: Record<string, string| string[]>,
        body: any,
        query: Record<string, string>
    ) {
        this.method = method;
        this.url = url;
        this.headers = headers;
        this.body = body;
        this.query = query;
    }
}