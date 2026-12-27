export enum CommandName {
    FindUserById = "X-Find-User-By-Id",
    FindUserByUsername = "X-Find-User-By-Username",
    FindAdById = "X-Find-Ad-By-Id",
    CreateAd = "X-Create-Ad",
    CreateUser = "X-Create-User",
    CreateUserWithAutoId = "X-Create-User-With-Auto-Id",
    CreateAdWithAutoId = "X-Create-Ad-With-Auto-Id",
    DeleteAd = "X-Delete-Ad",
    DeleteUser = "X-Delete-User",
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