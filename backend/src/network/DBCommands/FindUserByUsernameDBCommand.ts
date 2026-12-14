import { UserRepository } from "../../db/UserRepository";
import { User } from "../../objects/User";
import { Username } from "../../objects/Username";
import { IDBCommand } from "./IDBCommand";

export class FindUserByUsernameDBCommand extends IDBCommand {
    private user: Promise<User | null> | undefined;
    private username: Username;

    public constructor(username: Username){
        super();

        this.user = undefined;
        this.username = username;
    }

    public async execute(): Promise<void> {
        this.user = UserRepository.findByUsername(this.username);
    }

    public async getFoundedUser(): Promise<User | null> {
        if(this.user === undefined){
            throw new Error('FindUserByUsernameDBCommand::getFoundedUser: Невозможно получить найденого пользователя до выполнения комманды.');
        }

        return this.user;
    }

}