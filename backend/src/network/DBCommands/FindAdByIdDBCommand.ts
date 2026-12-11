import { AdRepository } from "../../db/AdRepository";
import { Ad } from "../../objects/Ad";
import { AdId } from "../../objects/AdId";
import { IDBCommand } from "./IDBCommand";

export class FindAdByIdDBCommand extends IDBCommand {
    private id: AdId;
    private ad: Promise<Ad | null> | undefined;

    public constructor(id: AdId){
        super();

        this.ad = undefined;
        this.id = id;
    }

    public async execute(): Promise<void> {
        this.ad = AdRepository.findById(this.id);
    };

    public async getFoundedAd(): Promise< Ad | null > {
        if(this.ad === undefined){
            throw new Error('FindAdByIdDBCommand::getFoundedAd: Невозможно получить результат поиска до выполнения комманды.');
        }
        
        return this.ad;
    }

}