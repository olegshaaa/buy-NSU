import { UserRepository } from "../../db/UserRepository";
import { User } from "../../objects/User";
import { UserId } from "../../objects/UserId";
import { IDBCommand } from "./IDBCommand";

export class FindUserByIdDBCommand extends IDBCommand {
    private user: Promise<User | null> | undefined;
    private id: UserId;

    public constructor(id: UserId){
        super();

        this.user = undefined;
        this.id = id;
    }

    public async execute(): Promise<void> {
        this.user = UserRepository.findById(this.id);
    };

    public async getFoundedUser(): Promise<User | null> {
        if(this.user === undefined){
            throw new Error('FindUserByIdDBCommand::getFoundedUser: Невозможно получить найденого пользователя до выполнения комманды.');
        }

        return this.user;
    }

}