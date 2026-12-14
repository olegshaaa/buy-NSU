import { AdRepository } from "../../db/AdRepository";
import { Ad } from "../../objects/Ad";
import { IDBCommand } from "./IDBCommand";

export class CreateAdDBCommand extends IDBCommand {
    private readonly ad: Ad;

    public constructor(ad: Ad){
        super();

        this.ad = ad;
    }

    public async execute(): Promise<void> {
        AdRepository.createAd(this.ad);
    };

}