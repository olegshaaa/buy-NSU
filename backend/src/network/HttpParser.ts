// Прием под
import { RawHttpObject } from './RawHttpObject'
import { IncomingMessage } from 'node:http'

export class HttpParser {
    private static parseHeaders(req: IncomingMessage): Record<string, string | string[]> {
        const headers: Record<string, string | string[]> = {};

        for (const [key, value] of Object.entries(req.headers)) {
            
            if (value == undefined) { 
                continue;
            }
            headers[key] = value;

            if (key.startsWith('x-')) {
                const parts = key.split('-');
                const normalizedKey = parts.map(part => 
                    part.charAt(0).toUpperCase() + part.slice(1)
                ).join('-');
                headers[normalizedKey] = value;
            } else {
                headers[key] = value;
            }
        }
        return headers
    }

    private static async parseBody(req: IncomingMessage): Promise<any> {
        const contentType = req.headers['content-type'];
        if (!contentType || !contentType.includes('application/json')) {
            throw new Error("HttpParser::parse - Content-Type must be application/json");
        }

        const bodyString = await new Promise<string>((resolve, reject) => {
            let body = '';
            req.on('data', (chunk: Buffer) => {
                body += chunk.toString();
            });

            req.on('end', () => {
                resolve(body);
            });

            req.on('error', (err: Error) => {
                reject(err);
            });
        });

        if(!bodyString || bodyString.trim() === '') {
            return null;
        }

        try {
            return JSON.parse(bodyString);
        } catch (err) {
            throw new Error("HttpParser::parse Error with body - invalid JSON");
        }
    }

    public static async parse(req: IncomingMessage): Promise<RawHttpObject> {
        if (!req.method || !req.url) {
            throw new Error("HttpParser::parse - missed method or url");
        }
        const methodUpper: string = req.method.toUpperCase();
        const fullUrl = new URL(req.url, 'http://localhost');
        const query: Record<string, string> = {};
        fullUrl.searchParams.forEach((value, key) => {
            if (value != undefined) {
                query[key] = value;
            }
        });

        const headers = HttpParser.parseHeaders(req);

        let body: any = null;
        if (methodUpper === 'POST' || methodUpper === 'PUT') {
            body = await HttpParser.parseBody(req);
        }

        return new RawHttpObject(
            methodUpper, fullUrl.pathname, headers, body, query
        );
    }
}