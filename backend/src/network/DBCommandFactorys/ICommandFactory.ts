import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";

export abstract class ICommandFactory {

    public abstract createCommand(rawHttp : RawHttpObject): IDBCommand;

}