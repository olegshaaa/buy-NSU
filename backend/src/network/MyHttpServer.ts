import { Server, createServer } from "node:http";
import { IncomingMessage, ServerResponse } from "node:http";
import { NetworkAggregator } from "./DBCommandFactorys/NetworkAgregator";
import { HttpResponseCreater } from "./HttpResponseCreater";
import { HttpParser } from "./HttpParser";
import { ICommandFactory } from "./DBCommandFactorys/ICommandFactory";
import { RawHttpObject } from "./RawHttpObject";
import { IDBCommand } from "./DBCommands/IDBCommand";
import { DBCommandResult } from "./DBCommands/ICommandResult";
import { DBCommandTokenFactory } from "./DBCommandTokenFactory";


class ServerConfig {
    public port: number;
    public host: string | null;
    public constructor(port: number, host: string | undefined) {
        this.port = port;
        this.host = host ? host : null;
    }
}

class RequestPipeline {
    private aggregator: NetworkAggregator;

    constructor(
        aggregator: NetworkAggregator
    ) {
        this.aggregator = aggregator;
    }

    public async process(req: IncomingMessage, res: ServerResponse): Promise<void> {
        const rawHttp: RawHttpObject = await HttpParser.parse(req);
        const token = DBCommandTokenFactory.create(rawHttp);
        const cmdName = rawHttp.headers['X-Command-Name'];
        if (cmdName === undefined || cmdName instanceof Array) {
            //TODO бросить Responce с плохим кодом (400, 403, 404)
            throw new Error("RequestPipline::process - Incorrect Http Request, missed 'X-Command-Name'");

        }
        // const factory: ICommandFactory = this.aggregator.getHandler(cmdName);
        // const cmd: IDBCommand = await factory.createCommand(rawHttp);
        const command = await this.aggregator.createCommand(token);
        //const result: ICommandResult = cmd.execute();

        
        const result: DBCommandResult;
        HttpResponseCreater.writeResponse(res, result);
    }
}

class MyHttpServer {
    private server: Server | null = null;
    private pipeline: RequestPipeline;
    private config: ServerConfig;

    private static DELAY: number = 5000;

    constructor(config: ServerConfig, pipeline: RequestPipeline) {
        this.config = config;
        this.pipeline = pipeline;
    }


    public async start(): Promise<void> {
        if (this.server) {
            return;
        }

        this.server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
            await this.pipeline.process(req, res);
        });

        this.server.on('error', (error: Error) => {
            //TODO обработка ошибок на уровне сервера
        });

        const host = this.config.host || '0.0.0.0';

        return new Promise((resolve, reject) => {
            this.server!.listen(this.config.port, host, () => {
                //TODO В логи инфо о старте сервера
                resolve();
            });

            setTimeout(() => {
                reject(new Error('MyHttpServer::start - timeout'));
            }, MyHttpServer.DELAY);
        });
    }

    public async stop(): Promise<void> {
        if (!this.server) {
            return;
        }

        return new Promise((resolve, reject) => {
            this.server!.close((error?: Error) => {
                if (error) {
                    reject(error);
                } else {
                    this.server = null;
                    resolve();
                }
            })
        });

    }
    public port(): number {
        if (!this.server) {
            throw new Error("MyHttpServer::port - server isn't run");
        }

        const address = this.server.address();
        if (!address) {
            throw new Error("MyHttpServer::port - server address isn't available");
        }

        if (typeof address === 'string') {
            throw new Error("MyHttpServer::port - server address isn't available")
        }

        return address.port;
    }
}


