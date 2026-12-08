import {LimitedArray} from './LimitedArray.js';

export class Ad {
    public readonly id: number;
    public title: string;
    public price: number;
    public description: string | null;
    public imagesUrl: LimitedArray<string> | null;
    public createdAt: Date;

    constructor(
        id: number, 
        title: string, 
        price: number, 
        description: string | null, 
        imagesUrl: LimitedArray<string> | null, 
        createdAt: Date
    ){
        if(imagesUrl!=null && imagesUrl.getCapacity() != 10){
            throw new Error(`Ad::constructor: Вместимость массива изображений должна составлять 10, а не ${imagesUrl.getCapacity()}`);
        }

        this.id = id;
        this.title = title;
        this.price = price;
        this.description = description;
        this.imagesUrl = imagesUrl;
        this.createdAt = createdAt;
    }
}