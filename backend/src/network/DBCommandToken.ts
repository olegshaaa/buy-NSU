export enum CommandName {
    FindUserById = "Find-User-By-Id",
    FindUserByUsername = "Find-User-By-Username",
    FindAdById = "Find-Ad-By-Id",
    CreateAd = "Create-Ad",
    CreateUser = "Create-User",
    CreateUserWithAutoId = "Create-User-With-Auto-Id",
    CreateAdWithAutoId = "Create-Ad-With-Auto-Id",
    DeleteAd = "Delete-Ad",
    DeleteUser = "Delete-User",
}

export class DBCommandToken {
    public commandName: CommandName;
    public initializerList: any | null = null;
    
    private static readonly VALID_COMMANDS = new Set<CommandName>(
        Object.values(CommandName)
    );

    constructor(commandName: string, initializerList: any) {
        if (!DBCommandToken.VALID_COMMANDS.has(commandName as CommandName)) {
            throw new Error("Token::constructor - invalid commandName");
        }
        this.commandName = commandName as CommandName;
        this.initializerList = initializerList;
    }
}