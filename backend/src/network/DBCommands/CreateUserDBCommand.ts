import { UserRepository } from "../../db/UserRepository";
import { User } from "../../objects/User";
import { IDBCommand } from "./IDBCommand";

export class CreateUserDBCommand extends IDBCommand {
    private readonly user: User;

    public constructor(user: User){
        super();

        this.user = user;
    }

    public async execute(): Promise<void> {
        UserRepository.createUser(this.user);
    };

}