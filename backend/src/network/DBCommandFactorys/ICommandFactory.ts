import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { DBCommandToken } from "../DBCommandToken";

export abstract class ICommandFactory {

    public abstract createCommand(rawHttp : RawHttpObject): Promise<IDBCommand>;

    public abstract create(token: DBCommandToken): Promise<IDBCommand>;
}