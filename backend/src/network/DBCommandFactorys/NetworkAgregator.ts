// По сути объект который выбирает фабрику по RawHttpRequest
// Внутри лежит Ключ-Значение
// Ключ - название команды
// значение: ссылка ICommandFactory

// Как сделать наиболее гибкую систему для

import { IDBCommand } from "../DBCommands/IDBCommand";
import { DBCommandToken, CommandName } from "../DBCommandToken";
import { ICommandFactory } from "./ICommandFactory";

export class NetworkAggregator {
    private mFactories: Record<CommandName, ICommandFactory>;

    constructor(factories: Record<CommandName, ICommandFactory>) {
        this.mFactories = factories;
    }
    
    public async createCommand(token: DBCommandToken): Promise<IDBCommand> {
        const name = token.commandName;
        const cmd: IDBCommand = await this.mFactories[name].create(token);
        return cmd;
    }
}