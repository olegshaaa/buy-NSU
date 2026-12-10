import { Ad } from './Ad.js'; 
import { Image } from './Image.js';
import { AdId } from './AdId.js';
import { AdTitle } from './AdTitle.js';
import { Price } from './Price.js';

export class AdMiniature {
    public readonly id: AdId;
    public title: AdTitle;
    public price: Price;
    public imageUrl: Image | null;

    constructor(
        id: AdId,
        title: AdTitle, 
        price: Price,
        imageUrl: Image | null
    ){
        this.id = id;
        this.title = title;
        this.price = price;
        this.imageUrl = imageUrl;
    }

}