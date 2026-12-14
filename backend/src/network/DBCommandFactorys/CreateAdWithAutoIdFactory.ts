import { IDBCommand } from "../DBCommands/IDBCommand";
import { Ad } from "../../objects/Ad";
import { ICommandFactory } from "./ICommandFactory";
import { RawHttpObject } from "../RawHttpObject";
import { CreateAdWithAutoIdDBCommand } from "../DBCommands/CreateAdWithAutoIdDBCommand";

export class CreateAdWithAutoIdFactory extends ICommandFactory {
    private createAdWithAutoId(rawHttp: RawHttpObject): Ad {

    }

    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const adWithAutoId: Ad = this.createAdWithAutoId(rawHttp);
        let command: IDBCommand = new CreateAdWithAutoIdDBCommand(adWithAutoId);
        return command;
    }
}