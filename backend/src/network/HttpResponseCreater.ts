import { ServerResponse } from "node:http";
import { DBCommandResult } from "./DBCommands/DBCommandResult";

export class HttpResponseCreater {
    public static writeResponse(res: ServerResponse, commandResult: DBCommandResult): void {
        const headers = {
            'Content-Type': 'application/json; charset=utf-8',
            ...commandResult.headers
        };

        res.writeHead(commandResult.statusCode, headers);
        let bodyString: string;

        if(commandResult.body === null || commandResult === undefined) {
            bodyString = '';
        } else if (typeof commandResult.body === 'string') {
            bodyString = commandResult.body;
        } else {
            try {
                bodyString = JSON.stringify(commandResult.body);
            } catch (err) {
                bodyString = JSON.stringify({error: 'Failed to serialize responce body'});
            }
        }
        
        res.end(bodyString);
    }
}