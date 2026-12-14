// Прием под
import { RawHttpObject } from './testServer'
import http, { IncomingMessage, ServerResponse } from 'node:http'

export class HttpParser {
    private static async parseBody(body: any) {

    }

    public static async parse(req: IncomingMessage): Promise<RawHttpObject> {
        return new Promise<RawHttpObject>(
            req.method, 
            req.url,
            req.headers,

        );
    }
}