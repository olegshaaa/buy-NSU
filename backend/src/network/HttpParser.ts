// Прием под
import { RawHttpObject } from './testServer'
import http, { IncomingMessage, ServerResponse } from 'node:http'

export class HttpParser {
    static async parse(req: IncomingMessage): Promise<RawHttpObject> {
        
    }
}