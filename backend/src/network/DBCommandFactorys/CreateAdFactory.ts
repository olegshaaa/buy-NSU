import { ICommandFactory } from "./ICommandFactory";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { CreateAdDBCommand } from "../DBCommands/CreateAdDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { Ad } from "../../objects/Ad";


export class CreateAdFactory extends ICommandFactory {

    private createAd(rawHttp: RawHttpObject): Ad {
        
    }
    
    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const ad: Ad = this.createAd(rawHttp);
        let command: IDBCommand = new CreateAdDBCommand(ad);
        return command;
    }
}