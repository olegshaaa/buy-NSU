import { UserRepository } from "../../db/UserRepository";
import { UserId } from "../../objects/UserId";
import { IDBCommand } from "./IDBCommand";

export class DeleteUserDBCommand extends IDBCommand {
    private id: UserId;

    public constructor(id: UserId){
        super();

        this.id = id;
    }

    public async execute(): Promise<void> {
        UserRepository.deleteUser(this.id);
    }

}