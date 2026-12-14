import { ICommandFactory } from "./ICommandFactory";
import { FindUserByUsernameDBCommand } from "../DBCommands/FindUserByUsernameDBCommand";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { Username } from "../../objects/Username";

export class FindUserByUsernameFactory extends ICommandFactory {
    private parseUsername(rawHttp: RawHttpObject): Username {

    }

    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const username: Username = this.parseUsername(rawHttp);
        let command: IDBCommand = new FindUserByUsernameDBCommand(username);
        return command;
    }
}