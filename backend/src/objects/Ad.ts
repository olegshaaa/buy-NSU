import { LimitedArray } from './LimitedArray.js';
import { Image } from './Image.js';
import { UserId } from './UserId.js';
import { AdId } from './AdId.js';

export class Ad {
    public readonly id: AdId;
    public readonly owner: UserId;
    public title: string;
    public price: number;
    public description: string | null;
    public imagesUrl: LimitedArray<Image>;
    public readonly createdAt: Date;

    constructor(
        id: AdId,
        owner: UserId,
        title: string, 
        price: number, 
        description: string | null, 
        imagesUrl: LimitedArray<Image>, 
        createdAt: Date
    ){
        if(imagesUrl.getCapacity() != 10){
            throw new Error(`Ad::constructor: Вместимость массива изображений должна составлять 10, а не ${imagesUrl.getCapacity()}`);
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