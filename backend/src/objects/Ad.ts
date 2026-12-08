export class Ad {
    public readonly id: number;
    public title: string;
    public price: number;
    public description: string | null;
    public imagesUrl: string[] | null;
    public createdAt: Date;

    constructor(
        id: number, 
        title: string, 
        price: number, 
        description: string | null, 
        imagesUrl: string[] | null, 
        createdAt: Date
    ){
        this.id = id;
        this.title = title;
        this.price = price;
        this.description = description;
        this.imagesUrl = imagesUrl;
        this.createdAt = createdAt;
    }
}