import { AdRepository } from "../../db/AdRepository";
import { Ad } from "../../objects/Ad";
import { AdId } from "../../objects/AdId";
import { IDBCommand } from "./IDBCommand";

export class CreateAdWithAutoIdDBCommand extends IDBCommand {
    private ad: Ad;
    private wasExecuted: boolean;

    public constructor(ad: Ad){
        super();

        this.wasExecuted = false;
        this.ad = ad;
    }

    public async execute(): Promise<void> {
        this.ad.id = await AdRepository.createAdWithAutoId(this.ad);
        this.wasExecuted = true;
    };

    public getCreatedAd(): Ad {
        if(!this.wasExecuted){
            throw new Error('CreateAdWithAutoIdDBCommand::getCreatedAd: Невозможно получить внесённое в базу объявление до выполнения комманды.');
        }
        
        return this.ad;
    }
    
    public getCreatedId(): AdId {
        if(!this.wasExecuted){
            throw new Error('CreateAdWithAutoIdDBCommand::getCreatedId: Невозможно получить внесённый в базу ID до выполнения комманды.');
        }
        
        return this.ad.id;
    }

}