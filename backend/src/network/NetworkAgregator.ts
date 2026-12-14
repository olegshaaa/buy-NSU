// По сути объект который выбирает фабрику по RawHttpRequest
// Внутри лежит Ключ-Значение
// Ключ - название команды
// значение: ссылка ICommandFactory

import { ICommandFactory } from "./DBCommandFactorys/ICommandFactory";

export class NetworkAggregator {
    private mHandlers: Record<string, ICommandFactory> = {};

    public registerHandler(name: string, factory: ICommandFactory): void {
        if (this.mHandlers[name] !== undefined) {
            throw new Error("NetworkAggregator::registerHandler - Factory with this name already exists");
        }
        this.mHandlers[name] = factory;
    }

    public getHandler(commandName: string): ICommandFactory {
        const factory: ICommandFactory | undefined = this.mHandlers[commandName];
        if (factory == undefined) {
            throw new Error("NetworkAggregator::getHandler - Unknown command name");
        }
        return factory;
    }
 
}