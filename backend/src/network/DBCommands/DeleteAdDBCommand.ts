import { AdRepository } from "../../db/AdRepository";
import { AdId } from "../../objects/AdId";
import { IDBCommand } from "./IDBCommand";

export class DeleteAdDBCommand extends IDBCommand {
    private id: AdId;

    public constructor(id: AdId){
        super();

        this.id = id;
    }

    public async execute(): Promise<void> {
        AdRepository.deleteAd(this.id);
    }

}