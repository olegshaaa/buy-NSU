import { LimitedArray } from './LimitedArray.js';
import { Image } from './Image.js';
import { UserId } from './UserId.js';
import { AdId } from './AdId.js';
import { AdTitle } from './AdTitle.js';
import { Price } from './Price.js';
import { AdDescription } from './AdDescription.js';

export const AD_MAX_IMAGES_NUMBER = 10;

export class Ad {
    public id: AdId;
    public owner: UserId;
    public title: AdTitle;
    public price: Price;
    public description: AdDescription | null;
    public imagesUrl: LimitedArray<Image>;
    public readonly createdAt: Date;

    constructor(
        id: AdId,
        owner: UserId,
        title: AdTitle, 
        price: Price, 
        description: AdDescription | null, 
        imagesUrl: LimitedArray<Image>, 
        createdAt: Date
    ){
        if(imagesUrl.getCapacity() != AD_MAX_IMAGES_NUMBER){
            throw new Error(`Ad::constructor: Вместимость массива изображений должна составлять ${AD_MAX_IMAGES_NUMBER}, а не ${imagesUrl.getCapacity()}`);
        }

        this.id = id;
        this.owner = owner;
        this.title = title;
        this.price = price;
        this.description = description;
        this.imagesUrl = imagesUrl;
        this.createdAt = createdAt;
    }
}