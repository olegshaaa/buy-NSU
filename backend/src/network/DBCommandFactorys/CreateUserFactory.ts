import { ICommandFactory } from "./ICommandFactory";
import { CreateUserDBCommand } from "../DBCommands/CreateUserDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { User } from '../../objects/User'

export class CreateUserFactory extends ICommandFactory {
    private createUser(rawHttp: RawHttpObject) : User {

    }

    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const user: User = this.createUser(rawHttp);
        let command: IDBCommand = new CreateUserDBCommand(user);
        return command;
    }
}