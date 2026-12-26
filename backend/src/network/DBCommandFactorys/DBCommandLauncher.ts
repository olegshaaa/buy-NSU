import { IDBCommand } from "../DBCommands/IDBCommand";
import { CommandName, DBCommandToken } from "../DBCommandToken";
import { DBCommandResult } from "../DBCommands/ICommandResult";


export class DBCommandLauncher{
    private command: IDBCommand;
    private name: CommandName;

    constructor(cmd: IDBCommand, name: CommandName) {
        this.command = cmd;
        this.name = name;
    }

    public async getResult(cmd: IDBCommand, name: CommandName): Promise<DBCommandResult> {
        if (name )
        cmd.execute()
    }
}