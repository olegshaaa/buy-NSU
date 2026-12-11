import { UserRepository } from "../../db/UserRepository";
import { User } from "../../objects/User";
import { UserId } from "../../objects/UserId";
import { IDBCommand } from "./IDBCommand";

export class CreateUserWithAutoIdDBCommand extends IDBCommand {
    private user: User;
    private wasExecuted: boolean;

    public constructor(user: User){
        super();

        this.wasExecuted = false;
        this.user = user;
    }

    public async execute(): Promise<void> {
        this.user.id = await UserRepository.createUserWithAutoId(this.user);
        this.wasExecuted = true;
    };

    public getCreatedUser(): User {
        if(!this.wasExecuted){
            throw new Error('CreateUserWithAutoIdDBCommand::getCreatedUser: Невозможно получить внесённого в базу пользователя до выполнения комманды.');
        }
        
        return this.user;
    }
    
    public getCreatedId(): UserId {
        if(!this.wasExecuted){
            throw new Error('CreateUserWithAutoIdDBCommand::getCreatedId: Невозможно получить внесённый в базу ID до выполнения комманды.');
        }
        
        return this.user.id;
    }

}