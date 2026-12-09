import { Ad } from './Ad.js'; 
import { Image } from './Image.js';
import { AdId } from './AdId.js';

export class AdMiniature {
    public readonly id: AdId;
    public title: string;
    public price: number;
    public imageUrl: Image | null;

    constructor(
        id: AdId,
        title: string, 
        price: number,
        imageUrl: Image | null
    ){
        this.id = id;
        this.title = title;
        this.price = price;
        this.imageUrl = imageUrl;
    }

}