import { ICommandFactory } from "./ICommandFactory";
import { IDBCommand } from "../DBCommands/IDBCommand";
import { RawHttpObject } from "../RawHttpObject";
import { User } from "../../objects/User";
import { CreateUserWithAutoIdDBCommand } from "../DBCommands/CreateUserWithAutoIdDBCommand";

export class CreateUserWithAutoIdFactory extends ICommandFactory {
    private createUserWithAutoId(rawHttp: RawHttpObject): User {

    }

    public createCommand(rawHttp: RawHttpObject): IDBCommand {
        const user: User = this.createUserWithAutoId(rawHttp);
        let command: IDBCommand = new CreateUserWithAutoIdDBCommand(user);
        return command;
    }
}