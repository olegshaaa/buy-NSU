import { Ad } from "../objects/Ad"; 
import { AdMiniature } from "../objects/AdMiniature";
import { Image } from "../objects/Image";

export class AdUtils {

    public static makeMiniature(ad: Ad): AdMiniature {
        var ctor_img: Image | undefined | null;
        
        ctor_img = ad.imagesUrl.getAll()[0];
        if(ctor_img == undefined){
            ctor_img = null;
        }
    
        return new AdMiniature(
            ad.id,
            ad.title,
            ad.price,
            ctor_img
        );
    }

}
